# Changed — Bundle Modifications Report (Part 029 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `29 / 83` (**278** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/720.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/720.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997)

#### 3. `bundles/preprod.bloxd.io/chunks/js/720.js` (Changed code · before: `L100-L285` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/720.js#L8-L11) · [Before (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/720.js#L100-L285)

```diff
-     var tV = PV(43189),
-       pV = PV(55824),
-       fV = PV(55829),
-       IV = PV(55836),
-       SV = PV(66313),
-       gV = PV(55819);
-     const jV = "openpbrFragmentDeclaration",
-       ZV = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     tV.d.IncludesShadersStore[jV] || (tV.d.IncludesShadersStore[jV] = ZV);
-     const cV = {
-       name: jV,
-       shader: ZV
-     };
-     var bV = PV(55633),
-       kV = PV(55635),
-       LV = PV(66306),
- ... (170 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "passPixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/721.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/721.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34)

#### 1. `bundles/preprod.bloxd.io/chunks/js/721.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/721.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/721.js#L4-L83)

```diff
-   66359: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "openpbrDielectricReflectance",
-       fV = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66366: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
- ... (64 more removed lines; see GitHub link above)
+   66963: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/721.js` (Changed code · before: `L85` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/721.js#L6) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/721.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => fP
+       passPixelShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/721.js` (Changed code · before: `L87-L266` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eee49cb4c1961c456759153e070e715d4846b534fab35a58c35ca6d396d5ba34) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/721.js#L8-L11) · [Before (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/721.js#L87-L266)

```diff
-     var tV = PV(43189),
-       pV = PV(56154),
-       fV = PV(56161),
-       IV = PV(56170),
-       SV = PV(55950),
-       gV = PV(55957),
-       jV = PV(66350),
-       ZV = PV(56001),
-       cV = PV(66235),
-       bV = PV(56175),
-       kV = PV(56194),
-       LV = PV(66237);
-     const TV = "openpbrFragmentSamplersDeclaration",
-       wV = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     tV.d.IncludesShadersStoreWGSL[TV] || (tV.d.IncludesShadersStoreWGSL[TV] = wV);
-     const nV = {
- ... (164 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "passPixelShader",
+       DU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/722.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/722.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/722.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/722.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/722.js#L4)

```diff
-   66420: (VV, XV, PV) => {
+   66966: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/722.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/722.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/722.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => IV
+       passCubePixelShaderWGSL: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/722.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-401b140cb5083f1fa58bb9d83653fb02e12d951673d9a9dfc61442c3eae7f9d5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/722.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/722.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "textureMergerPixelShader",
-       fV = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "passCubePixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/723.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/723.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10)

#### 1. `bundles/preprod.bloxd.io/chunks/js/723.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/723.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/723.js#L4)

```diff
-   66422: (VV, XV, PV) => {
+   66973: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/723.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/723.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/723.js#L6)

```diff
-       textureMergerPixelShader: () => IV
+       passCubePixelShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/723.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9addcede5fbd81d19cdc6c58b19ac744a19bec5f13d92a9421ad5fa12fb03d10) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/723.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/723.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "textureMergerPixelShader",
-       fV = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "passCubePixelShader",
+       DU = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/724.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/724.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/724.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/724.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/724.js#L4)

```diff
-   66431: (VV, XV, PV) => {
+   66991: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/724.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535cc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/724.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/724.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => IV
+       fxaaPixelShaderWGSL: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/724.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dc03efff2cd99bd394e6a77f668ec04c6d9ef3f5e939e656e89fe69567c535cc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/724.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/724.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "proceduralVertexShader",
-       fV = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fxaaPixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/725.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299)

#### 1. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/725.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/725.js#L4)

```diff
-   66439: (VV, XV, PV) => {
+   66999: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/725.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/725.js#L6)

```diff
-       proceduralVertexShader: () => IV
+       fxaaVertexShaderWGSL: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/725.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/725.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "proceduralVertexShader",
-       fV = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fxaaVertexShader",
+       DU = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/726.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/726.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/726.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/726.js#L4)

```diff
-   66452: (VV, XV, PV) => {
+   67002: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/726.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/726.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/726.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => IV
+       fxaaPixelShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/726.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/726.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/726.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "greasedLinePixelShader",
-       fV = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fxaaPixelShader",
+       DU = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/727.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/727.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688)

#### 1. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/727.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/727.js#L4)

```diff
-   66469: (VV, XV, PV) => {
+   67007: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/727.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/727.js#L6)

```diff
-       greasedLinePixelShader: () => IV
+       fxaaVertexShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/727.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/727.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "greasedLinePixelShader",
-       fV = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fxaaVertexShader",
+       DU = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/728.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/728.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/728.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/728.js#L4-L7)

```diff
-   66477: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       rebuildScenePbrPipelines: () => SV,
-       rebuildSceneRenderables: () => gV
+   67021: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L9-L18` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/728.js#L8-L15) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/728.js#L9-L18)

```diff
-     var tV = PV(55492),
-       pV = (VV, XV) => VV.order - XV.order,
-       fV = 8,
-       IV = VV => gV(VV);
-     async function SV(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await jV(VV, "pbr", XV)
-     }
-     async function gV(VV) {
-       await jV(VV, void 0, !1)
+     var qU = yU(43243);
+     yU(56318), yU(56325);
+     const RU = "pbrUboDeclaration",
+       DU = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L20-L192` → after: `L17-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L17-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/728.js#L17-L245) · [Before (L20-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/728.js#L20-L192)

```diff
-     async function jV(VV, XV, SV) {
-       const gV = VV;
-       if (!gV._built && !SV) return;
-       const jV = gV._lightListVersion ?? 0,
-         ZV = gV.surface.engine,
-         cV = VV => {
-           gV._z ? VV.forEach((VV => VV())) : (0, tV.f)(ZV, (() => VV.forEach((VV => VV()))))
-         };
-       let bV = !1,
-         kV = !1,
-         LV = !1,
-         TV = !1;
-       try {
-         for (let VV = 1;; VV++) {
-           if (void 0 !== XV) {
-             await wV();
- ... (157 more removed lines; see GitHub link above)
+   },
+   67044: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       pbrPixelShader: () => ay
+     });
+     var qU = yU(43243),
+       RU = yU(56517),
+       DU = yU(56526),
+       VU = yU(56529),
+       kU = yU(56511);
+     const MU = "pbrFragmentDeclaration",
+       ZU = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     qU.c.IncludesShadersStore[MU] || (qU.c.IncludesShadersStore[MU] = ZU);
+     const nU = {
+       name: MU,
+       shader: ZU
+ ... (213 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/90.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/90.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L4)

```diff
-   36457: (VV, XV, PV) => {
+   11128: (UU, oU) => {
+     oU.e = 8, oU.j = function(UU, oU, yU, qU) {
+       if (!Array.isArray(UU)) return !!UU;
+       oU -= Math.floor(oU), yU -= Math.floor(yU), qU -= Math.floor(qU);
+       for (var RU = 0; RU < UU.length; RU += 6)
+         if (oU >= UU[RU] && oU < UU[RU + 3] && yU >= UU[RU + 1] && yU < UU[RU + 4] && qU >= UU[RU + 2] && qU < UU[RU + 5]) return !0;
+       return !1
+     }, oU.h = function(UU) {
+       for (var oU = [], yU = 0; yU < UU.length; yU++) {
+         var qU = UU[yU];
+         if (2 !== qU.length || 3 !== qU[0].length || 3 !== qU[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var RU = 0; RU < 3; RU++) {
+           var DU = qU[0][RU],
+             VU = qU[1][RU];
+           if (!Number.isInteger(DU) || !Number.isInteger(VU) || DU < 0 || VU > 8 || DU >= VU) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           oU[6 * yU + RU] = DU / 8, oU[6 * yU + RU + 3] = VU / 8
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L6` → after: `L27-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L27-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L27-L156) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L6)

```diff
-       e: () => tV
+       B: () => mU,
+       D: () => pU,
+       F: () => ZU,
+       I: () => hU,
+       c: () => qU,
+       e: () => RU,
+       g: () => CU,
+       j: () => MU,
+       m: () => wU,
+       p: () => kU,
+       q: () => VU,
+       t: () => DU,
+       x: () => PU
+     });
+     const qU = 51 == yU.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       RU = .002,
+ ... (114 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L9-L35` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L160-L161) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L9-L35)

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
+         "Belt Lift": 1,
+         "Belt Drop": -1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L37-L63` → after: `L163-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L163-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L163-L185) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L37-L63)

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
+       DU = "Belt Tunnel",
+       VU = 5,
+       kU = "|exit";
+ 
+     function MU(UU, oU) {
+       return oU ? `${DU}|meta|rot${UU}${kU}` : 1 === UU ? DU : `${DU}|meta|rot${UU}`
+     }
+ 
+     function ZU(UU) {
+       return UU.endsWith(kU) && UU.startsWith(`${DU}|`)
+     }
+     const nU = [
+         [0, -1],
+         [-1, 0],
+         [0, 1],
+         [1, 0]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L65-L91` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L187-L190) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L65-L91)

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
+       pU = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L93-L119` → after: `L192-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L192-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L192-L271) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L93-L119)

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
+       mU = "|right";
+ 
+     function CU(UU) {
+       return UU.split("|")[0] !== TU ? null : UU.endsWith(PU.leftFront) ? "leftFront" : UU.endsWith(PU.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function wU(UU, oU, yU) {
+       return function(UU) {
+         const oU = CU(UU);
+         return null === oU ? [] : pU[oU]
+       }(UU).map((UU => "right" === UU ? [yU, -oU] : "left" === UU ? [-yU, oU] : [oU, yU]))
+     }
+ 
+     function KU(UU) {
+       return UU.split("|")[0] === hU && UU.endsWith(mU)
+     }
+ ... (64 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L121-L146` → after: `L273-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L273-L280) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L121-L146)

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
+       itemTexture: "slime_trail",
+       solid: !1,
+       model: "rotatable",
+       modelScale: 8,
+       customModelInfo: {
+         yOffset: -.5,
+         unlit: !0,
+         yRotOffset: -Math.PI / 2
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L148-L173` → after: `L282-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L282-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L282-L661) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L148-L173)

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
+       blockModel: "slime_trail",
+       heldItemGlb: "Slime Trail",
+       unlitStandaloneMesh: !0,
+       Ip: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...hU.Ie],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function aU(UU, oU) {
+       let {
+         textureAnimation: yU,
+         rotatable: qU = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L175-L205` → after: `L663-L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L663-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L663-L13020) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L175-L205)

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
+       YU = {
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
+ ... (12342 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L207-L234` → after: `L13022-L13265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR13022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L13022-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L13022-L13265) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L207-L234)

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
+       uU = UU => 0 === UU ? FU.e : LU[UU].name;
+ 
+     function XU(UU) {
+       return null !== LU[UU].meta.open
+     }
+     const EU = LU.Unloaded.id,
+       WU = {
+         "Patterned Yellow Glass": 1007,
+         "Black Concrete Slab|meta|rot4|side": 1220,
+         Grenade: 1221,
+         "Cherry Block": 1270,
+         "Bouncy Bomb Block": 1271,
+         "Obby Rocket": 1272,
+         "Kill Spikes": 1278,
+         "Corn Plant|FreshlyGrown": 1290,
+         "Loot Chest|meta|rot4": 1294,
+ ... (228 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L236-L262` → after: `L13267-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR13267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L13267-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L13267-L13599) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L236-L262)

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
+       [cU, iU] = Object.entries(LU).at(-1);
+     if (cU !== Object.keys(WU).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${cU}": ${iU.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
+     Object.entries(WU).forEach((UU => {
+       let [oU, yU] = UU;
+       if (LU[oU].id !== yU) throw new Error(`${oU} id is not ${yU}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
+     }));
+     for (const Uo of mU.t) {
+       const UU = (0, hU.Kc)(Uo);
+       if (!LU[UU]) throw new Error(`Missing Mob Spawner Block for mob type ${Uo}: please add '...getMobSpawnerBlock("${Uo}"),' to the end of blockInitInfo.ts`)
+     }
+     for (const Uo of CU.i) {
+       var fU;
+       if (null === (fU = CU.h[Uo]) || void 0 === fU || !fU.supportsFriendship) continue;
+       const UU = (0, hU.Ec)(Uo);
+       if (!LU[UU]) throw new Error(`Missing Mob Painting Block for mob type ${Uo}: please add '...getMobPaintingBlock("${Uo}"),' to the end of blockInitInfo`)
+     }
+ ... (317 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L264-L292` → after: `L13601-L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR13601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L13601-L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L13601-L15175) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L264-L292)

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
+       KU = [(0, qU.h)([
+         [
+           [0, 0, 7],
+           [8, 8, 8]
+         ]
+       ]), (0, qU.h)([
+         [
+           [7, 0, 0],
+           [8, 8, 8]
+         ]
+       ]), (0, qU.h)([
+         [
+           [0, 0, 0],
+           [8, 8, 1]
+         ]
+       ]), (0, qU.h)([
+ ... (1559 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L294-L322` → after: `L15177-L15178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15177-L15178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15177-L15178) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L294-L322)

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
+       TU = {
+         underside: "deep_drill_bottom"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L324-L351` → after: `L15180-L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15180-L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15180-L15181) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L324-L351)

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
+       hU = {
+         backRuns: !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L353-L379` → after: `L15183-L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15183-L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15183-L15184) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L353-L379)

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
+       PU = {
+         backRuns: !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L381-L409` → after: `L15186-L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15186-L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15186-L15187) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L381-L409)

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
+       pU = {
+         underside: "sky_tap_bottom"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L411-L438` → after: `L15189-L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15189-L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15189-L15463) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L411-L438)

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
+       mU = {
+         uniform: !0
+       },
+       CU = {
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
+ ... (259 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L440-L465` → after: `L15465-L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15465-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15465-L15511) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L440-L465)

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
+       AU = "reactor_frame",
+       HU = 4,
+       bU = 4,
+       xU = 400;
+ 
+     function NU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
+       return {
+         animTextures: Array.from({
+           length: oU
+         }, ((oU, qU) => `${UU}${yU}${qU}`)),
+         animationInterval: qU
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L467-L494` → after: `L15513-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15513-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15513-L15515) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L467-L494)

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
+       LU = {
+         ...gU,
+         altActionable: !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L496-L524` → after: `L15517-L15619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L15517-L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L15517-L15619) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L496-L524)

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
+       IU = {
+         ttb: 5e11,
+         drops: null
+       };
+ 
+     function BU(UU, oU, yU, qU) {
+       return {
+         [UU]: oU,
+         [`${UU}|meta|rot1|${yU}`]: {
+           ...oU,
+           ...qU
+         }
+       }
+     }
+ 
+     function jU(UU, oU, yU) {
+ ... (87 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L527` → after: `L16112-L16520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L16112-L16520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/90.js#L16112-L16520) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/90.js#L527)

```diff
-     for (const pV of Object.values(tV)) pV.msPerRound = 60 / pV.fireRate * 1e3, pV.msPerRoundTouchScreen = void 0 !== pV.fireRateWithHeldTouch ? 60 / pV.fireRateWithHeldTouch * 1e3 : pV.msPerRound, pV.cadenceMs ??= pV.msPerRound, pV.altYVelocityInaccuracy ??= pV.yVelocityInaccura … [truncated]
+ 
+     function ZU(UU, oU) {
+       const [yU, RU] = qU.b[UU];
+       return "left" === oU ? [-yU, -RU] : [yU, RU]
+     }
+   },
+   11170: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU,
+       e: () => RU,
+       f: () => hU,
+       g: () => PU,
+       i: () => mU,
+       l: () => ZU,
+       p: () => MU,
+       q: () => TU,
+ ... (393 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/91.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/91.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/91.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/91.js#L4)

```diff
-   39931: (VV, XV, PV) => {
+   36461: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/91.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/91.js#L6-L11)

```diff
-       d: () => IV,
-       e: () => gV,
-       i: () => jV,
-       m: () => ZV,
-       p: () => SV,
-       s: () => wV
+       b: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41-L53` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/91.js#L9-L524) · [Before (L41-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/91.js#L41-L53)

```diff
-       name: "diamondVariants",
-       materials: fV.n,
-       kinds: fV.j.map((VV => VV.trimStart())),
-       inheritsFrom: VV => ({
-         material: "Diamond",
-         kind: VV
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (VV, XV) => {
-         if ("Fragment" === XV) return {
-           translationKey: "Magmasteel" === VV ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
-         }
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L56-L9613` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/91.js#L527) · [Before (L56-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/91.js#L56-L9613)

```diff
- 
-     function bV(VV) {
-       return {
-         translationKey: `item:${(0,tV.We)(VV)}`
-       }
-     }
-     const kV = {
-         name: "decorativeArmour",
-         materials: fV.e,
-         kinds: pV.e,
-         inheritsFrom: VV => ({
-           material: "Diamond",
-           kind: VV
-         }),
-         displayName: bV
-       },
- ... (9542 more removed lines; see GitHub link above)
+     for (const RU of Object.values(qU)) RU.msPerRound = 60 / RU.fireRate * 1e3, RU.msPerRoundTouchScreen = void 0 !== RU.fireRateWithHeldTouch ? 60 / RU.fireRateWithHeldTouch * 1e3 : RU.msPerRound, RU.cadenceMs ??= RU.msPerRound, RU.altYVelocityInaccuracy ??= RU.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/92.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/92.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4` → after: `L4-L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/92.js#L4-L9423) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/92.js#L4)

```diff
-   39940: (VV, XV, PV) => {
+   39942: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU
+     });
+     var qU = yU(39951);
+ 
+     function RU() {
+       const UU = {},
+         oU = (oU, yU) => {
+           UU[oU] = {
+             type: "Item",
+             textureInfo: "off_roader",
+             heldItemGlb: yU,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1
+ ... (9404 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L7` → after: `L9426-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L9426-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/92.js#L9426-L9432) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/92.js#L7)

```diff
-       c: () => pV
+       e: () => CU,
+       h: () => kU,
+       i: () => TU,
+       k: () => hU,
+       o: () => MU,
+       s: () => wU,
+       v: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L9-L10` → after: `L9434-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L9434-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/92.js#L9434-L9666) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/92.js#L9-L10)

```diff
-     const tV = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       pV = 50 == PV.j ? ["canAutoStep", "speedMultiplier"] : null
+     var qU = yU(411),
+       RU = yU(730),
+       DU = yU(11146),
+       VU = yU(36461);
+ 
+     function kU(UU, oU) {
+       console.assert("meta|charging1" === oU.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|charging1");
+       const yU = {
+         ...oU
+       };
+       return delete yU.rootMetaDesc, {
+         [UU]: {
+           ...oU,
+           textureInfo: oU.textureName
+         },
+         [`${UU}|meta|charging2`]: {
+ ... (217 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/93.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/93.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L4-L340` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/93.js#L4-L10) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/93.js#L4-L340)

```diff
-   39942: (VV, XV, PV) => {
-     if (PV.d(XV, {
-         d: () => gV,
-         e: () => pV,
-         g: () => IV,
-         h: () => fV,
-         i: () => UV,
-         m: () => nV
-       }), 50 == PV.j) var tV = PV(39948);
-     const pV = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       fV = ["Blade", "Guard", "Handle"],
-       IV = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   39925: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU,
+       f: () => RU
+     });
+     const qU = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       RU = 51 == yU.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4-L40810` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L4-L131) · [Before (L4-L40810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L4-L40810)

```diff
-   40052: (VV, XV, PV) => {
-     var tV = {
-       "./67/67_Atlas.png": 29142,
-       "./67/67_Model.glb": 35344,
-       "./67/67_Reconstructed.glb": 35346,
-       "./67/variations/0_67_default.png": 29145,
-       "./Armour Collector/Armour Collector_Atlas.png": 29150,
-       "./Armour Collector/Armour Collector_Model.glb": 35352,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 35360,
-       "./Armour Collector/variations/0_armour collector_default.png": 29157,
-       "./Bear/BearSaddle_Atlas.png": 29162,
-       "./Bear/Bear_Atlas.png": 29165,
-       "./Bear/Bear_Model.glb": 35363,
-       "./Bear/variations/0_bear_default.png": 29170,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29176,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 35365,
- ... (40791 more removed lines; see GitHub link above)
+   39929: (UU, oU, yU) => {
+     if (yU.d(oU, {
+         e: () => MU,
+         f: () => RU,
+         g: () => VU,
+         j: () => DU,
+         k: () => lU,
+         o: () => wU
+       }), 51 == yU.j) var qU = yU(39933);
+     const RU = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       DU = ["Blade", "Guard", "Handle"],
+       VU = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40814-L40817` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L137-L139) · [Before (L40814-L40817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40814-L40817)

```diff
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
+         Blade: 1,
+         Guard: .6,
+         Handle: .4
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40820-L40834` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L145-L148) · [Before (L40820-L40834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40820-L40834)

```diff
-         pg: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
-         canRun: !1,
-         jumpMultiplier: 2.25,
-         canAutoStep: !0,
-         riderOffset: [0, .25, -.5],
-         pose: "driving",
-         effect: {
-           name: "Driving",
-           icon: "Red Kart"
+         defence: {
+           name: "Bulwark",
+           amount: .06,
+           describe: UU => `${aU(.06*UU)} less damage taken`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40836-L40859` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L150-L153) · [Before (L40836-L40859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40836-L40859)

```diff
-         speedMultiplier: 12,
-         fluidSpeedMultiplier: .4 / 12,
-         movementForceMultiplier: .5,
-         maxPushDistance: 10,
-         standingFriction: 2,
-         disableFootstepSounds: !0,
-         horizontalBounciness: .6,
-         steering: gV
-       },
-       ZV = {
-         ...gV,
-         gripStrength: 5,
-         turnRate: 2.2
-       },
-       cV = {
-         pg: 3,
- ... (8 more removed lines; see GitHub link above)
+         coins: {
+           name: "Midas",
+           amount: 4,
+           describe: UU => `Mobs you slay drop ${Math.round(4*UU)}+ extra coins`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40861-L40880` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L155-L159) · [Before (L40861-L40880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40861-L40880)

```diff
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: ZV,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .025,
-           maxIntensity: .5,
-           durationMs: 250
-         }
-       };
- 
-     function bV(VV, XV) {
-       return {
-         ...cV,
-         speedMultiplier: XV,
- ... (4 more removed lines; see GitHub link above)
+         crit: {
+           name: "Keen Edge",
+           chance: .12,
+           amount: .6,
+           describe: UU => `${aU(.12*UU)} chance to strike for +60% damage`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40882-L40901` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L161-L164) · [Before (L40882-L40901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40882-L40901)

```diff
-         horizontalBounciness: 0,
-         steering: {
-           ...ZV,
-           turnRate: 1.65
-         }
-       }
-     }
-     const kV = {
-       [tV.i.KART]: {},
-       [tV.i.OFF_ROADER]: cV,
-       [tV.i.CAR]: {
-         pg: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
- ... (4 more removed lines; see GitHub link above)
+         bossBane: {
+           name: "Bossbane",
+           amount: .2,
+           describe: UU => `+${aU(.2*UU)} damage to bosses`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40903-L40907` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L166-L171) · [Before (L40903-L40907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40903-L40907)

```diff
-         horizontalBounciness: .45,
-         steering: {
-           ...gV,
-           gripStrength: 7.5,
-           turnRate: 2.6
+         firePool: {
+           name: "Magma Pool",
+           chance: .15,
+           amount: .12,
+           cooldownMs: 3e3,
+           describe: UU => `${aU(.15*UU)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40909-L40914` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L173-L176) · [Before (L40909-L40914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40909-L40914)

```diff
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .0125,
-           maxIntensity: .25,
-           durationMs: 250
+         lifesteal: {
+           name: "Bloodthirst",
+           amount: .06,
+           describe: UU => `Heal ${aU(.06*UU)} of the damage you deal`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40916` → after: `L178-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L178-L184) · [Before (L40916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40916)

```diff
-         speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block",  … [truncated]
+         starfall: {
+           name: "Starfall",
+           chance: .1,
+           amount: .6,
+           cooldownMs: 4e3,
+           describe: UU => `${aU(.1*UU)} chance to call a falling star that hits nearby mobs and slows them`
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40918-L40940` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L186-L190) · [Before (L40918-L40940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40918-L40940)

```diff
-       [tV.i.GOLD_MINING_DRILL]: bV("Gold Mining Drill", 5),
-       [tV.i.IRON_MINING_DRILL]: bV("Iron Mining Drill", 4),
-       [tV.i.DIAMOND_MINING_DRILL]: bV("Diamond Mining Drill", 6),
-       [tV.i.MOONSTONE_MINING_DRILL]: bV("Moonstone Mining Drill", 7),
-       [tV.i.ARMORED_CAR]: {
-         pg: 4.5,
-         gravityMultiplier: 4,
-         jumpMultiplier: 2.5,
-         speedMultiplier: 9,
-         fluidSpeedMultiplier: .4 / 9,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Armored Car"
-         },
-         standingFriction: 1.6,
- ... (7 more removed lines; see GitHub link above)
+       pU = {
+         eclipseField: {
+           name: "Eclipse Field",
+           description: "Right-click: slow every mob within 6 blocks for 3s",
+           cooldownMs: 25e3
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40942-L40973` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L192-L195) · [Before (L40942-L40973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40942-L40973)

```diff
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .03,
-           maxIntensity: .5,
-           durationMs: 300
-         }
-       }
-     };
- 
-     function LV(VV) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: VV,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
- ... (16 more removed lines; see GitHub link above)
+         starfall: {
+           name: "Meteor Shower",
+           description: "Right-click: call five falling stars around you",
+           cooldownMs: 3e4
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40975-L40978` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L197-L200) · [Before (L40975-L40978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40975-L40978)

```diff
-         airborneMode: {
-           activeMovementType: tV.n.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
+         magmaWave: {
+           name: "Magma Wave",
+           description: "Right-click: lay a line of fire pools ahead of you",
+           cooldownMs: 2e4
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40980-L40985` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L202-L205) · [Before (L40980-L40985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40980-L40985)

```diff
-         airborneMovement: LV(13)
-       },
-       wV = {
-         [tV.m.WOOD]: {},
-         [tV.m.IRON]: {
-           airborneMovement: LV(17)
+         bloodPact: {
+           name: "Blood Pact",
+           description: "Right-click: heal 30% of your health",
+           cooldownMs: 4e4
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40987-L40988` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L207-L210) · [Before (L40987-L40988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40987-L40988)

```diff
-         [tV.m.GOLD]: {
-           airborneMovement: LV(21)
+         moonDash: {
+           name: "Moon Dash",
+           description: "Right-click: dash forward, striking mobs you pass",
+           cooldownMs: 12e3
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L40990-L41001` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L212-L215) · [Before (L40990-L41001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L40990-L41001)

```diff
-         [tV.m.DIAMOND]: {
-           airborneMovement: LV(25)
-         }
-       },
-       nV = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...sV("Red"),
-         airborneMode: {
-           activeMovementType: tV.n.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
+         warcry: {
+           name: "Warcry",
+           description: "Right-click: deal 30% more damage for 8s",
+           cooldownMs: 35e3
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41003-L41004` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L217-L220) · [Before (L41003-L41004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41003-L41004)

```diff
-         airborneMovement: {
-           model: "heading"
+         quake: {
+           name: "Quake",
+           description: "Right-click: slam the ground, hurling mobs within 5 blocks",
+           cooldownMs: 18e3
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41006-L41009` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L222-L225) · [Before (L41006-L41009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41006-L41009)

```diff
-         airborneFallSpeedLimit: {
-           maxFallSpeed: 3,
-           slowDownSeconds: .15,
-           compensateGravity: !0
+         gildedEdge: {
+           name: "Gilded Edge",
+           description: "Right-click: your next 5 hits deal 50% more damage",
+           cooldownMs: 25e3
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41012-L41029` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L228-L229) · [Before (L41012-L41029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41012-L41029)

```diff
-       eV = {
-         [tV.e.YELLOW]: sV("Yellow"),
-         [tV.e.WHITE]: sV("White"),
-         [tV.e.RED]: sV("Red"),
-         [tV.e.PURPLE]: sV("Purple"),
-         [tV.e.PINK]: sV("Pink"),
-         [tV.e.ORANGE]: sV("Orange"),
-         [tV.e.MAGENTA]: sV("Magenta"),
-         [tV.e.LIME]: sV("Lime"),
-         [tV.e.LIGHT_GRAY]: sV("Light Gray"),
-         [tV.e.LIGHT_BLUE]: sV("Light Blue"),
-         [tV.e.GREEN]: sV("Green"),
-         [tV.e.GRAY]: sV("Gray"),
-         [tV.e.CYAN]: sV("Cyan"),
-         [tV.e.BROWN]: sV("Brown"),
-         [tV.e.BLUE]: sV("Blue"),
- ... (2 more removed lines; see GitHub link above)
+       mU = 51 == yU.j ? qU.b : null,
+       CU = "skyblock:forged:";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41031-L41134` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L231-L232) · [Before (L41031-L41134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41031-L41134)

```diff
-     function sV(VV) {
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${VV} Balloon`,
-           duration: 16e3
-         }
-       }
-     }
-     const YV = {
-       [tV.s.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [tV.s.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
- ... (88 more removed lines; see GitHub link above)
+     function wU(UU, oU) {
+       return `${UU} ${oU}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41138-L41141` → after: `L237-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L237-L242) · [Before (L41138-L41141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41138-L41141)

```diff
-       return (0, fV.Nc)(VV) ? null : (0, fV.hb)(UV.n, (XV => {
-         var PV;
-         return null !== (PV = VV[(0, UV.f)(XV)]) && void 0 !== PV ? PV : 1
-       }), Float64Array)
+       let {
+         blade: oU,
+         guard: yU,
+         handle: qU
+       } = UU;
+       return `${CU}${oU.toLowerCase()}-${yU.toLowerCase()}-${qU.toLowerCase()}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41145-L41159` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L246-L253) · [Before (L41145-L41159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41145-L41159)

```diff
-       return (0, fV.Nc)(VV) ? null : (0, fV.hb)(UV.n, (XV => {
-         const PV = VV[(0, UV.f)(XV)];
-         return void 0 === PV ? CV.Unset : PV ? CV.On : CV.Off
-       }), Uint8Array)
-     }
- 
-     function FV(VV, XV, PV) {
-       if (VV) {
-         let PV = !1;
-         for (let tV = 0; tV < XV.length; tV++) {
-           const pV = VV[XV[tV]];
-           if (pV === CV.On) return !0;
-           pV === CV.Off && (PV = !0)
-         }
-         if (PV) return !1
+       if (! function(UU) {
+           return "string" === typeof UU && UU.startsWith(CU)
+         }(UU)) return null;
+       const oU = UU.slice(CU.length).split("-").map((UU => RU.find((oU => oU.toLowerCase() === UU))));
+       return 3 !== oU.length || oU.includes(void 0) ? null : {
+         blade: oU[0],
+         guard: oU[1],
+         handle: oU[2]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41163-L41220` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L256) · [Before (L41163-L41220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41163-L41220)

```diff
-     const KV = {
-       [tV.o.DEFAULT]: new lV(pV.h, {}),
-       [tV.o.BOAT]: new lV(IV, SV),
-       [tV.o.GLIDER]: new lV(TV, wV),
-       [tV.o.BALLOON]: new lV(nV, eV),
-       [tV.o.SLEEPING]: new lV({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
-           icon: "Red Bed"
-         },
-         movementForceMultiplier: 0,
-         disableBaseMovement: !0
- ... (42 more removed lines; see GitHub link above)
+     const eU = new Map;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41223-L41604` → after: `L259-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L259-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L259-L278) · [Before (L41223-L41604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41223-L41604)

```diff
-       return KV[VV]
-     }
- 
-     function WV(VV, XV) {
-       return KV[VV].getAllSettingsForTier(XV)
-     }
- 
-     function* dV() {
-       for (const VV in KV) {
-         const XV = Number(VV);
-         yield XV
-       }
-     }
- 
-     function aV(VV, XV, PV) {
-       const tV = XV ? VV.fluidSpeedMultiplier : PV ? VV.landSpeedMultiplier : VV.airSpeedMultiplier;
- ... (366 more removed lines; see GitHub link above)
+       var oU;
+       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mU;
+       const qU = "string" === typeof UU ? FU(UU) : UU;
+       if (null === qU) return null;
+       const RU = KU(qU),
+         MU = yU === mU ? eU.get(RU) : void 0;
+       if (void 0 !== MU) return MU;
+       const CU = function(UU, oU) {
+         var yU, qU, RU, MU, mU, CU, wU, FU, eU;
+         const {
+           blade: lU,
+           guard: JU,
+           handle: GU
+         } = UU, YU = VU, QU = lU === JU && JU === GU, AU = rU((1 + YU[lU].bladeDamage) * (QU ? 1 + hU : 1)), HU = null !== (yU = oU.damageMultiplier) && void 0 !== yU ? yU : AU, bU = null !== (qU = oU.cooldownMultiplier) && void 0 !== qU ? qU : YU[GU].handleCooldown, xU = null != … [truncated]
+           const oU = {},
+             yU = {};
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41606-L41643` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L280-L282) · [Before (L41606-L41643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41606-L41643)

```diff
-         }
-         return CV(136) + "D" in UV && lV(), void(VV[eV[38]][eV[61]] = eV[1])
-       }
-       FV(VV[eV[38]].heading = VV[-eV[51]] > eV[1] ? VV[eV[2]][XV(eV[50]) + XV(eV[53]) + XV(eV[54])] : VV[eV[2]][XV(eV[50]) + XV(eV[53]) + XV(eV[54])] + Math[eV[52]], VV[eV[38]][eV[61]] = VV[eV[9]] * Math[XV(eV[62])](VV[-eV[51]]) * (eV[2] - VV[eV[15]][XV(140) + XV(eV[51]) + XV(142 … [truncated]
-     }, SV = (...VV) => {
-       function XV(VV) {
-         return typeof jV[VV] === eV[17] ? jV[VV] = function(...VV) {
-           for (FV(VV[eV[13]] = eV[2], VV[-eV[63]] = 'D10gb+x3hO^JNRw6rf/LUtpj<5IsQ8ld"=YnvPCGcuK;.|$_X,V:4B(EZ72mAq[*}ioaFS?]eHTk{W%y#z&`~>9!)@M', VV[eV[0]] = "" + (VV[eV[1]] || ""), VV[eV[15]] = VV[eV[0]].length, VV[eV[10]] = [], VV[eV[39]] = eV[1], VV[eV[31]] = eV[1], VV[eV[7]] … [truncated]
-             if (VV[-eV[36]] = VV[-eV[63]].indexOf(VV[eV[0]][VV[eV[3]]]), VV[-eV[36]] !== -eV[2])
-               if (VV[eV[7]] < eV[1]) VV[eV[7]] = VV[-eV[36]];
-               else {
-                 FV(VV[eV[7]] += VV[-eV[36]] * eV[30], VV[eV[39]] |= VV[eV[7]] << VV[eV[31]], VV[eV[31]] += (VV[eV[7]] & eV[32]) > eV[33] ? eV[34] : eV[35]);
-                 do {
-                   FV(VV[eV[10]].push(VV[eV[39]] & eV[12]), VV[eV[39]] >>= eV[11], VV[eV[31]] -= eV[11])
-                 } while (VV[eV[31]] > eV[21]);
-                 VV[eV[7]] = -eV[2]
- ... (22 more removed lines; see GitHub link above)
+           for (const DU of Object.keys(oU)) {
+             const UU = 3 === yU[DU] ? TU : 2 === yU[DU] ? nU : 1;
+             oU[DU] = rU(oU[DU] * UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41645-L41676` → after: `L284-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L284-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L284-L320) · [Before (L41645-L41676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41645-L41676)

```diff
-           return IV > -eV[2] && tV.push((pV | IV << fV) & eV[12]), YV(tV)
-         }(ZV[VV[eV[1]]]) : jV[VV[eV[1]]]
-       }
-       VV[eV[13]] = eV[16], FV(pV()[XV(eV[65])](CV, VV[eV[1]][eV[64]][eV[1]], eV[1], VV[eV[1]][eV[64]][eV[38]]), pV()[XV(eV[65])](lV, eV[1], eV[1], eV[2]), pV().fw(lV, lV, pV()[XV(152)], VV[eV[2]]));
-       const PV = pV()[XV(153)](CV, lV);
-       pV().ck(EV, CV, lV, -PV);
-       const tV = VV[eV[15]] / eV[66],
-         fV = eV[2] - Math[XV(154)](-VV[eV[38]] * tV);
-       FV(pV()[XV(155)](EV, EV, -fV * VV[eV[1]].pg / tV), VV[eV[1]][XV(156) + XV(157)](EV))
-     }
-   },
-   41317: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => gV,
-       h: () => ZV
-     });
- ... (16 more removed lines; see GitHub link above)
+           return oU
+         }(UU), tU = null !== (wU = oU.ability) && void 0 !== wU ? wU : null, gU = void 0 !== oU.name, LU = null !== (FU = oU.name) && void 0 !== FU ? FU : QU ? `Pure ${lU} Sword` : `${YU[JU].epithet} ${lU} Sword`, IU = null !== (eU = oU.lore) && void 0 !== eU ? eU : `Forged by th … [truncated]
+           let {
+             blade: oU,
+             guard: yU,
+             handle: qU
+           } = UU;
+           const RU = VU;
+           return kU * (RU[oU].value + RU[yU].value + RU[qU].value)
+         }(UU), jU = YU[lU].value + YU[JU].value + YU[GU].value, SU = gU ? "Tier 5" : jU <= 4 ? "Tier 1" : jU <= 8 ? "Tier 2" : jU <= 14 ? "Tier 3" : jU <= 22 ? "Tier 4" : "Tier 5", dU = [];
+         1 !== HU && dU.push(`${OU(HU-1)} damage`);
+         1 !== bU && dU.push(`${aU(1/bU-1)} faster strikes`);
+         1 !== xU && dU.push(`${OU(xU-1)} knockback`);
+         NU > 0 && dU.push(`+${NU} reach`);
+         zU > 0 && dU.push(`${aU(zU)} less damage taken while held`);
+         const uU = [];
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41678` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L322-L323) · [Before (L41678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41678)

```diff
-       return jV
+       }(qU, null !== (oU = yU[RU]) && void 0 !== oU ? oU : {});
+       return yU === mU && eU.set(RU, CU), CU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41681-L41689` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L326-L327) · [Before (L41681-L41689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41681-L41689)

```diff
-     function SV(VV, XV, PV) {
-       const tV = Math.floor(XV.base[0] + pV),
-         fV = Math.floor(XV.max[0] - pV),
-         IV = Math.floor(XV.base[2] + pV),
-         SV = Math.floor(XV.max[2] - pV);
-       for (let pV = tV; pV <= fV; pV++)
-         for (let XV = IV; XV <= SV; XV++)
-           if (VV(pV, PV, XV)) return !0;
-       return !1
+     function sU(UU, oU) {
+       return "Blade" === oU ? UU.blade : "Guard" === oU ? UU.guard : UU.handle
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41693-L41859` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L331) · [Before (L41693-L41859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41693-L41859)

```diff
-       return VV.WH && VV.pg > 0 && VV.depenetrate && null === VV.iH
-     }
-     const jV = {
-       base: [0, 0, 0],
-       max: [0, 0, 0]
-     };
- 
-     function ZV(VV, XV, PV) {
-       const fV = PV.base[1],
-         gV = Math.floor(fV),
-         ZV = IV(VV, PV, gV),
-         cV = ZV - fV;
-       if (!(cV >= tV)) return 0;
-       if (SV(XV, PV, gV)) return 0;
-       const bV = jV;
-       for (let tV = 0; tV < 3; tV++) bV.base[tV] = PV.base[tV], bV.max[tV] = PV.max[tV];
- ... (151 more removed lines; see GitHub link above)
+       return Math.round(100 * UU) / 100
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41862-L41863` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L334-L335) · [Before (L41862-L41863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41862-L41863)

```diff
-     function SV(VV, XV) {
-       return gV(VV) + 4 * gV(XV)
+     function aU(UU) {
+       return `${Math.round(100*UU)}%`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L41867` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/94.js#L339) · [Before (L41867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/94.js#L41867)

```diff
-       return (Math.round(VV / (Math.PI / 2)) % 4 + 4) % 4
+       return `${UU>=0?"+":""}${aU(UU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/95.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/95.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372)

#### 1. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L4)

```diff
-   6085: (VV, XV, PV) => {
+   39951: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L6-L9` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L6-L10) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L6-L9)

```diff
-       d: () => hX,
-       h: () => cP,
-       j: () => xX,
-       n: () => XP,
+       b: () => MU,
+       f: () => RU,
+       g: () => qU,
+       k: () => ZU,
+       o: () => nU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L11-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L12) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L11-L18)

```diff
-       s: () => HX,
-       v: () => DX,
-       y: () => JX,
-       C: () => rX,
-       G: () => ZP,
-       J: () => jP,
-       L: () => NX,
-       P: () => vX
+       u: () => VU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L20-L56` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L14-L15) · [Before (L20-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L20-L56)

```diff
-     var tV = PV(2732);
-     const pV = Function.prototype.toString,
-       fV = RegExp.prototype.exec,
-       IV = Reflect.apply,
-       SV = Function.prototype.call,
-       gV = Function.prototype.apply,
-       jV = Function.prototype.bind,
-       ZV = Object.defineProperty,
-       cV = Uint8Array;
-     let bV, kV;
-     try {
-       bV = globalThis.crypto, kV = void 0 === bV || null === bV ? void 0 : bV.getRandomValues
-     } catch {}
-     const LV = "bloxdBindApply";
-     let TV;
-     try {
- ... (21 more removed lines; see GitHub link above)
+     const qU = 51 == yU.j ? [0, -.55, .15] : null,
+       RU = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L58-L109` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L17-L18) · [Before (L58-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L58-L109)

```diff
-     function FV(VV, XV) {
-       return VV === `function ${XV}() { [native code] }` || VV === `function ${XV}() {\n    [native code]\n}`
-     }
-     const KV = 0,
-       rV = 1,
-       WV = 2;
-     let dV = KV;
- 
-     function aV(VV, XV, PV) {
-       if (dV === WV && lV === sV && ! function() {
-           const VV = CV;
-           return OV >= nV && (EV(kV, bV, [VV]), OV = 0), VV[OV++] < 256 / wV
-         }()) return function(VV, XV, PV) {
-         return EV(VV, XV, PV ?? 0)
-       }(...arguments);
-       if (dV === KV || lV === YV) return IV(VV, XV, PV);
- ... (36 more removed lines; see GitHub link above)
+     function DU(UU) {
+       return `Car Dash ${UU} Silhouette`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L113-L138` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L22) · [Before (L113-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L113-L138)

```diff
-       iV = VV >= 3 ? aV : IV, dV = VV % 3
-     }
-     const DV = Function.prototype.toString,
-       BV = Object.getOwnPropertyDescriptor,
-       QV = Object.prototype.hasOwnProperty,
-       oV = RegExp.prototype.exec,
-       hV = TextEncoder.prototype.encodeInto,
-       qV = String.prototype.startsWith,
-       GV = Number.prototype.toString,
-       JV = WeakMap.prototype.get,
-       NV = WeakMap.prototype.set,
-       RV = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
-       MV = new TextEncoder,
-       AV = new Uint8Array(1024),
-       yV = 9999999,
-       xV = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
- ... (10 more removed lines; see GitHub link above)
+       return kU(DU(UU))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L142-L143` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L26) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L142-L143)

```diff
-       const XV = iV(oV, xV, [VV]);
-       return null === XV ? VV : XV[1]
+       return `INTERNAL_MESH_Dash ${UU.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L145-L242` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L28) · [Before (L145-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L145-L242)

```diff
-     var XX = PV(2750);
-     const PX = Function.prototype.toString,
-       tX = Object.getOwnPropertyDescriptor,
-       pX = RegExp.prototype.exec,
-       fX = Object.prototype.hasOwnProperty,
-       IX = Set.prototype.has,
-       SX = WeakMap.prototype.get,
-       gX = WeakMap.prototype.set,
-       jX = Reflect.get,
-       ZX = Object.getPrototypeOf,
-       cX = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
- 
-     function bX(VV, XV, PV) {
-       return {
-         code: VV,
-         holder: XV,
- ... (82 more removed lines; see GitHub link above)
+     const MU = 5;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L245-L272` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L31) · [Before (L245-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L245-L272)

```diff
-       let XV;
-       try {
-         const PV = jX(globalThis, VV);
-         XV = "function" === typeof PV ? PV.prototype : void 0
-       } catch {}
-       return () => XV
-     }
- 
-     function CX(VV, XV, PV) {
-       return PV.map((PV => bX(VV, XV, PV)))
-     }
-     const lX = bX("rx", UX("HTMLCanvasElement"), "getContext"),
-       EX = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
-       OX = {
-         webgpu: [...CX("gd", UX("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CX("gq", UX("GPUQueue"), ["submit", "writeBuffer"]), ...CX("ge", UX("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CX("gp", UX("GPURenderPassEncoder … [truncated]
-         webgl: [...CX("g2", UX("WebGL2RenderingContext"), [...EX, "drawArraysInstanced", "drawElementsInstanced"]), lX],
- ... (12 more removed lines; see GitHub link above)
+       return `Car Dash Driver ${UU}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L276-L504` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/95.js#L35) · [Before (L276-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/95.js#L276-L504)

```diff
-       try {
-         const XV = SP(VV),
-           PV = iV(SX, KX, [XV]);
-         return VP(PV, VV) ? dX(VV, !0) : `${dX(VV,!1)}${mV(PV??XV)}`
-       } catch {
-         return `${dX(VV,!1)}${mV(void 0)}`
-       }
-     }
- 
-     function dX(VV, XV) {
-       let {
-         code: PV,
-         key: tV
-       } = VV;
-       return `wh:${PV}${XV?"-dbg":""}:${tV}`
-     }
- ... (213 more removed lines; see GitHub link above)
+       return kU(ZU(UU))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/96.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/96.js` (546 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4-L34` → after: `L4-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4-L472) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4-L34)

```diff
-   36554: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => bV,
-       f: () => jV,
-       h: () => ZV,
-       j: () => cV
-     });
-     var tV = PV(3924),
-       pV = PV(3926),
-       fV = PV(1646),
-       IV = PV(1338),
-       SV = PV(1270),
-       gV = PV(1452);
- 
-     function jV(VV, XV) {
-       return null === VV ? null : {
- ... (15 more removed lines; see GitHub link above)
+   40068: (UU, oU, yU) => {
+     var qU = {
+       "./67/67_Atlas.png": 29240,
+       "./67/67_Model.glb": 35396,
+       "./67/67_Reconstructed.glb": 35398,
+       "./67/variations/0_67_default.png": 29245,
+       "./Armour Collector/Armour Collector_Atlas.png": 29250,
+       "./Armour Collector/Armour Collector_Model.glb": 35405,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 35409,
+       "./Armour Collector/variations/0_armour collector_default.png": 29258,
+       "./Bear/BearSaddle_Atlas.png": 29261,
+       "./Bear/Bear_Atlas.png": 29268,
+       "./Bear/Bear_Model.glb": 35418,
+       "./Bear/variations/0_bear_default.png": 29276,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29278,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 35424,
+ ... (453 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L37-L43` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L475-L476) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L37-L43)

```diff
-       let {
-         locked: XV,
-         children: PV
-       } = VV;
-       return XV ? (0, gV.jsx)(kV, {
-         children: PV
-       }) : PV
+       var oU = DU(UU);
+       return yU(oU)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L47-L61` → after: `L480-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L480-L484) · [Before (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L47-L61)

```diff
-       var XV;
-       let {
-         children: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, IV.F)(), {
-         userContext: pV
-       } = (0, SV.d)(), jV = null !== (XV = pV.dailyDrop) && void 0 !== XV && XV.hidden ? tV("dailyDrop:lockedFromHidden") : tV("dailyDrop:lockedFrom");
-       return (0, gV.jsx)(fV.h, {
-         tooltipInner: (0, gV.jsx)(gV.Fragment, {
-           children: jV
-         }),
-         children: PV
-       })
+       if (!yU.o(qU, UU)) {
+         var oU = new Error("Cannot find module '" + UU + "'");
+         throw oU.code = "MODULE_NOT_FOUND", oU
+       }
+       return qU[UU]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L64` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L490) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L64)

```diff
-   36281: (VV, XV, PV) => {
+   41194: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L66` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L492) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L66)

```diff
-       EverythingMenu: () => nb
+       default: () => DU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L68-L77` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L494-L495) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L68-L77)

```diff
-     var tV = PV(70),
-       pV = PV(87),
-       fV = PV(1250),
-       IV = PV.n(fV),
-       SV = PV(1596),
-       gV = PV(1338),
-       jV = PV(2498),
-       ZV = PV(1736),
-       cV = PV(1267),
-       bV = PV(1452);
+     var qU = yU(41202),
+       RU = yU.n(qU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L80-L81` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L498-L500) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L80-L81)

```diff
-       return !!VV.iconElement || !!VV.faIcon
-     }
+       var oU = [],
+         yU = [],
+         qU = null;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L83-L104` → after: `L502-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L502-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L502-L522) · [Before (L83-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L83-L104)

```diff
-     function LV(VV) {
-       var XV;
-       let {
-         items: PV,
-         link: tV,
-         onClick: pV,
-         selectedItemId: fV,
-         className: LV,
-         padStartsOnTab: TV = !0
-       } = VV;
-       const {
-         t: wV
-       } = (0, gV.F)(), nV = (0, cV.k)(), eV = [];
-       for (const IV of PV) {
-         var sV;
-         const VV = eV[eV.length - 1];
- ... (6 more removed lines; see GitHub link above)
+       function DU(yU, RU) {
+         var DU = qU[yU],
+           kU = qU[RU];
+         DU && kU && (function(UU, oU, yU, qU) {
+           if (UU.wnU) return oU.wnU ? function(UU, oU) {
+             var yU = (UU[3] - UU[0]) / 2,
+               qU = (oU[3] - oU[0]) / 2,
+               RU = UU[0] + yU - (oU[0] + qU),
+               DU = UU[2] + yU - (oU[2] + qU),
+               VU = yU + qU;
+             return RU * RU + DU * DU <= VU * VU
+           }(yU, qU) : VU(yU, qU);
+           if (oU.wnU) return VU(qU, yU);
+           return !0
+         }(DU, kU, oU[yU], oU[RU]) && function(UU, oU, yU) {
+           var qU = oU.I5,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L106-L165` → after: `L524-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L524-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L524-L554) · [Before (L106-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L106-L165)

```diff
-       const UV = nV && PV.every(kV);
-       return (0, bV.jsxs)("div", {
-         className: IV()("MenuSideBarBody", LV),
-         "data-pad-tabs": "2",
-         children: [eV.map(((VV, XV) => {
-           var PV;
-           return (0, bV.jsxs)("div", {
-             className: "MenuSideBarSection",
-             children: [VV.title && (0, bV.jsx)("div", {
-               className: "MenuSideBarSectionTitle",
-               children: wV(VV.title)
-             }), VV.items.map((VV => {
-               var XV;
-               const PV = kV(VV);
-               return (0, bV.jsxs)("div", {
-                 "data-pad-tab": !0,
- ... (44 more removed lines; see GitHub link above)
+       return {
+         name: "collideEntities",
+         order: 70,
+         state: {
+           wnU: !1,
+           CVU: 1,
+           wVU: 1,
+           callback: null,
+           pVU: 0,
+           mVU: 0
+         },
+         JG: null,
+         pB: null,
+         system: function(VU, kU) {
+           for (var MU = UU.YG, ZU = 0; ZU < kU.length; ZU++) {
+             var nU = kU[ZU].I5,
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L168-L202` → after: `L572-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L572-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L572-L582) · [Before (L168-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L168-L202)

```diff
-       let {
-         columnRef: XV,
-         shown: PV = !0,
-         ...pV
-       } = VV;
-       const fV = (0, tV.useRef)(null),
-         {
-           before: gV,
-           after: jV
-         } = (0, TV.d)(fV, "y");
-       return (0, tV.useLayoutEffect)((() => {
-         const VV = fV.current,
-           XV = VV.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!XV || 0 === VV.clientHeight) return;
-         const PV = parseFloat(getComputedStyle(VV).scrollPaddingTop) || 0,
-           tV = VV.getBoundingClientRect(),
- ... (19 more removed lines; see GitHub link above)
+       return {
+         name: "collideTerrain",
+         order: 0,
+         state: {
+           callback: null
+         },
+         JG: function(oU, yU) {
+           var qU = UU.entities;
+           qU.enU(oU) && (qU.BqU(oU).body.dh = function(yU) {
+             var qU = UU.YG.lnU(oU).callback;
+             qU && qU(yU, oU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L204-L205` → after: `L584-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L584-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L584-L589) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L204-L205)

```diff
-         })]
-       })
+         },
+         pB: function(oU, yU) {
+           var qU = UU.entities;
+           qU.enU(oU) && (qU.BqU(oU).body.dh = null)
+         }
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L207-L220` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L591-L595) · [Before (L207-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L207-L220)

```diff
-     var nV = PV(3354),
-       eV = PV(1270),
-       sV = PV(3727),
-       YV = PV(4906),
-       UV = PV(112),
-       CV = PV(2298),
-       lV = PV(3586),
-       EV = PV(3589),
-       OV = PV(1982),
-       FV = PV(1593),
-       KV = PV(6442),
-       rV = PV(24),
-       WV = PV(36286);
- 
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
+     })
+   },
+   41279: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L222-L227` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L597-L609) · [Before (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L222-L227)

```diff
-       let {
-         setApplySettingsCallback: XV
-       } = VV;
-       const {
-         clientEscMenuOptions: PV
-       } = (0, rV.k)(["clientEscMenuOptions"]), [pV, fV] = (0, tV.useState)(!1), [IV, SV] = (0, tV.useState)(!1), [gV, jV] = (0, tV.useState)(6400), [cV, kV] = (0, tV.useState)(3600), [LV, TV] = (0, tV.useState)(!1), [wV, nV] = (0, tV.useState)(!1);
+       return {
+         name: "jqU",
+         order: 99,
+         state: {
+           qJ: 1.5
+         },
+         JG: null,
+         pB: null,
+         system: function(oU, yU) {
+           for (var qU = UU.camera.UoU, DU = 0; DU < yU.length; DU++) RU(yU[DU], qU, UU)
+         }
+       }
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L229-L241` → after: `L611-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L611-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L611-L617) · [Before (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L229-L241)

```diff
-       function eV(VV) {
-         const XV = "screenshot" === VV ? SV : fV;
-         XV(!0);
-         const PV = LV ? "normals" : wV ? "depth" : null;
-         WV.devTools.downloadScene(VV, {
-           width: gV,
-           height: cV,
-           colouring: PV
-         }).catch((VV => {
-           console.error("Couldn't download the scene", VV)
-         })).finally((() => {
-           XV(!1)
-         }))
+     function RU(UU, oU, yU) {
+       if (yU.YG.snU(UU.I5)) {
+         var qU = yU.YG.zRU(UU.I5).mesh;
+         if (qU.metadata) {
+           var RU = oU < UU.qJ;
+           yU.bT.fyU(qU, !RU)
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L346-L363` → after: `L620-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L620-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L620-L629) · [Before (L346-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L346-L363)

```diff
-     var aV = PV(10675),
-       iV = PV(146),
-       zV = PV(1272),
-       uV = PV(6003),
-       vV = PV(36299),
-       DV = PV(4687),
-       BV = PV(4834),
-       QV = PV(1799),
-       oV = PV(1427),
-       hV = PV(1391),
-       qV = PV(2455),
-       GV = PV(2566),
-       JV = PV(1786),
-       NV = PV(411),
-       RV = PV(653),
-       MV = PV(3596),
- ... (2 more removed lines; see GitHub link above)
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
+     })
+   },
+   41266: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => DU
+     });
+     var qU = yU(422),
+       RU = yU.n(qU);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L366-L383` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L632-L681) · [Before (L366-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L366-L383)

```diff
-       let {
-         until: XV,
-         className: PV
-       } = VV;
-       const {
-         t: tV,
-         selectedLanguage: pV
-       } = (0, gV.F)(), fV = new Date(XV).toLocaleDateString((0, gV.u)(pV.code, yV), {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       });
-       return (0, bV.jsx)("span", {
-         className: PV,
-         children: tV(yV, {
-           date: fV
- ... (2 more removed lines; see GitHub link above)
+       let oU = 0;
+       const yU = RU().create(),
+         qU = RU().create();
+ 
+       function DU(VU, kU) {
+         if (VU.rnU === oU) return;
+         VU.rnU = oU;
+         const MU = UU.YG.GDU(VU.Yp);
+         MU && DU(MU, kU);
+         const ZU = UU.YG.iUU(VU.I5),
+           nU = UU.YG.iUU(VU.Yp);
+         if (nU)
+           if (VU.xDU ? VU.xDU(yU, kU, VU.offset) : RU().copy(yU, VU.offset), kU) RU().add(ZU.poU, nU.poU, yU);
+           else {
+             const oU = ZU.RP || UU.RP;
+             for (let UU = 0; UU < 3; UU++) qU[UU] = nU.position[UU] - oU[UU] + yU[UU];
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L385-L395` → after: `L683-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L683-L693) · [Before (L385-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L385-L395)

```diff
-     var HV = PV(4872),
-       mV = PV(2421),
-       VX = PV(4239),
-       XX = PV(2432),
-       PX = PV(873),
-       tX = PV(4237);
-     const pX = {
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
+   },
+   41283: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => TU
+     });
+     var qU = yU(422),
+       RU = yU.n(qU),
+       DU = yU(40386),
+       VU = yU(40218),
+       kU = yU(41290),
+       MU = yU(40405);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L398` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L696-L701) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L398)

```diff
-       return null !== XV && void 0 !== XV ? XV : VX.o[VV]
+       const yU = oU.knU || oU;
+       void 0 === yU.M_?.aLightLevels && (yU.k_("aLightLevels", 4), yU.M_.aLightLevels = (0, DU.l)());
+       const {
+         M_: qU
+       } = oU;
+       !qU || void 0 !== qU.aLightLevels && null !== qU.aLightLevels && qU.aLightLevels !== yU.M_?.aLightLevels || (qU.aLightLevels = (0, DU.l)()), UU.bT.kDU && yU.material && UU.bT.kDU(yU.material)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L402-L406` → after: `L705-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L705-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L705-L710) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L402-L406)

```diff
-       let {
-         store: PV,
-         managementUrl: tV
-       } = VV;
-       if (!(0, VX.i)(PV)) return null;
+       const yU = (0, DU.k)(oU);
+       for (const qU of yU) ZU(UU, qU);
+       return yU
+     }
+ 
+     function TU(UU) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L408-L409` → after: `L712-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L712-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L712-L766) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L408-L409)

```diff
-         store: PV,
-         url: PV === XV || !(0, XX.d)(XV) ? fX(PV, tV) : null
+         name: "mesh",
+         order: 100,
+         state: {
+           W8: null,
+           fDU: null,
+           mesh: null,
+           offset: null,
+           QnU: null,
+           ZC: !1,
+           AnU: !0,
+           HnU: !0,
+           bnU: null,
+           NnU: null,
+           znU: -1
+         },
+         JG: function(oU, yU) {
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L412-L432` → after: `L769-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L769-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L769-L782) · [Before (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L412-L432)

```diff
-     async function SX() {
-       try {
-         return function(VV) {
-           const XV = new Map;
-           for (const {
-               store: PV,
-               status: tV,
-               autoRenewStatus: pV,
-               managementUrl: fV
-             }
-             of Object.values(VV.subscriptions)) !(0, VX.i)(PV) || (0, VX.l)(tV) || "willNotRenew" === pV || XV.has(PV) || XV.set(PV, fX(PV, fV));
-           return Array.from(XV, (VV => {
-             let [XV, PV] = VV;
-             return {
-               store: XV,
-               managementUrl: PV
- ... (5 more removed lines; see GitHub link above)
+   },
+   41186: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       PhysicsState: () => DU,
+       default: () => VU,
+       setFloatingYValue: () => ZU,
+       InU: () => MU,
+       BnU: () => nU
+     });
+     var qU = yU(422),
+       RU = yU.n(qU);
+     class DU {
+       constructor() {
+         this.body = null, this.RV = null, this.Lh = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L442-L450` → after: `L786-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L786-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L786-L813) · [Before (L442-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L442-L450)

```diff
-     function LX(VV, XV, PV) {
-       const tV = RV.q[(0, RV.l)(RV.q, XV)],
-         pV = void 0 === tV ? void 0 : (0, jX.b)(VV.entitlements, tV.entitlementId);
-       return void 0 === pV || null === pV.expiresAt || (0, VX.h)(pV) <= PV ? null : pV.willRenew && null === pV.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(pV.expiresAt, PV)
-       } : {
-         renews: !1,
-         at: (0, VX.h)(pV)
+     function VU(UU) {
+       return {
+         name: "physics",
+         order: 40,
+         state: new DU,
+         JG: function(oU, yU) {
+           yU.Lh = UU, yU.RV = null, yU.body = UU.physics.ih(), MU(yU, UU.YG.iUU(yU.I5))
+         },
+         pB: function(oU, yU) {
+           if (UU.YG.hasPosition(yU.I5)) {
+             var qU = UU.YG.iUU(yU.I5);
+             nU(yU, qU), TU(yU, qU, 0, !1)
+           }
+           UU.physics.fh(yU.body)
+         },
+         system: function(oU, yU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L453-L458` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L816) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L453-L458)

```diff
-     var TX = PV(4709);
-     const wX = {
-       cancel: !1,
-       resume: !1,
-       manage: !1
-     };
+     var kU = RU().create();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L460-L463` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L818-L821) · [Before (L460-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L460-L463)

```diff
-     function nX() {
-       (0, ZX.b)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+     function MU(UU, oU) {
+       var yU = UU.body.Qh,
+         qU = oU.WDU;
+       RU().copy(yU.base, qU), RU().set(yU.vec, oU.width, oU.height, oU.width), RU().add(yU.max, yU.base, yU.vec), ZU(UU, oU, UU.RV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L465-L474` → after: `L823-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L823-L827) · [Before (L465-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L465-L474)

```diff
-     async function eX() {
-       try {
-         var VV;
-         const {
-           offering: XV
-         } = await (0, tX.getBillingClient)().getOfferings((0, MV.m)(RV.h.id).placementId);
-         return null !== (VV = null === XV || void 0 === XV ? void 0 : XV.packages.find(TX.isPricedPackage)) && void 0 !== VV ? VV : null
-       } catch (XV) {
-         return console.warn("Billing: loading the rank plan's price failed:", XV), null
-       }
+ 
+     function ZU(UU, oU, yU) {
+       UU.RV = yU;
+       const qU = oU.RP ?? UU.Lh.RP;
+       UU.body.I9 = null !== yU ? yU - qU[1] : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L477-L526` → after: `L830-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L830-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L830-L835) · [Before (L477-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L477-L526)

```diff
-     function sX(VV) {
-       const {
-         userContext: XV
-       } = (0, eV.d)(), {
-         superRankInfo: PV
-       } = XV, pV = (0, mV.usePurchasesAllowed)(), fV = (0, NV.Rc)(PV), IV = VV && pV && (fV || XV.ranksMayChange), [SV, gV] = (0, tV.useState)(null), [jV, ZV] = (0, tV.useState)(!1), [cV, bV] = (0, tV.useState)(!1), [kV, LV] = (0, tV.useState)(null);
-       (0, tV.useEffect)((() => {
-         if (!IV) return;
-         let VV = !1;
-         const PV = () => {
-           Promise.all([(0, tX.getBillingClient)().getSubscriptions(), eX()]).then((PV => {
-             let [tV, pV] = PV;
-             VV || (gV({
-               for: XV,
-               answer: tV,
-               pkg: pV
- ... (34 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       var yU = UU.body.Qh.base,
+         qU = oU.width / 2,
+         RU = oU.FRU;
+       RU[0] = yU[0] + qU, RU[1] = yU[1], RU[2] = yU[2] + qU
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L528-L529` → after: `L837-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L837-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L837-L851) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L528-L529)

```diff
-       function wV() {
-         return !(0, mV.sessionActsForAccount)(XV) && (nX(), !0)
+     function TU(UU, oU, yU, qU) {
+       var DU = UU.body.HC;
+       RU().ep(kU, oU.FRU, DU, yU), qU && RU().lerp(kU, oU.poU, kU, .3), RU().copy(oU.poU, kU)
+     }
+   },
+   41179: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       PositionState: () => RU,
+       default: () => DU,
+       SnU: () => VU
+     });
+     const qU = yU(422);
+     class RU {
+       constructor() {
+         this.position = null, this.width = .8, this.height = .8, this.FRU = null, this.poU = null, this.WDU = null, this.RP = null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L532-L536` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L855) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L532-L536)

```diff
-       function nV(VV) {
-         VV instanceof gX.d && "loginRequired" === VV.code ? nX() : LV(function(VV) {
-           return VV instanceof gX.d && "storeUnavailable" === VV.code ? (console.warn("Billing: the store didn't take a subscription change:", VV), "store:subscriptionStoreUnavailable") : VV instanceof gX.d && "subscriptionActionUnavailable" === VV.code ? (console.warn("Billing:  … [truncated]
-         }(VV))
-       }
+     function DU(UU) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L538-L558` → after: `L857-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L857-L862) · [Before (L538-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L538-L558)

```diff
-         subscription: TV,
-         loadFailed: IV && fV && jV,
-         busy: cV,
-         errorKey: kV,
-         change: async function(VV, PV) {
-           if (null === TV || cV || wV()) return;
-           if (void 0 !== PV && !await PV()) return;
-           bV(!0), LV(null);
-           const tV = (0, tX.getBillingClient)();
-           try {
-             const PV = await ("cancel" === VV ? tV.cancelSubscription(TV.key) : tV.resumeSubscription(TV.key));
-             gV({
-               for: XV,
-               answer: PV,
-               pkg: TV.pkg
-             }), (0, kX.f)()
- ... (5 more removed lines; see GitHub link above)
+         name: "position",
+         order: 41,
+         state: new RU,
+         JG: function(oU, yU) {
+           var RU = [0, 0, 0];
+           yU.position && qU.copy(RU, yU.position), yU.position = RU, yU.FRU = qU.create(), yU.poU = qU.create(), yU.WDU = new Float32Array(6), UU.xRU(yU.position, null, yU.FRU), qU.copy(yU.poU, yU.FRU), VU(yU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L560-L570` → after: `L864-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L864-L871) · [Before (L560-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L560-L570)

```diff
-         openManagePage: async function() {
-           if (null === TV || cV || wV()) return;
-           const VV = window.open("", "_blank");
-           bV(!0), LV(null);
-           try {
-             const XV = await (0, tX.getBillingClient)().subscriptionManagementUrl(TV.key, bX.h.get().getCurrentLanguageCode());
-             null === VV ? window.open(XV, "_blank", "noopener") : (VV.opener = null, VV.location.href = XV)
-           } catch (XV) {
-             null === VV || void 0 === VV || VV.close(), nV(XV)
-           } finally {
-             bV(!1)
+         pB: null,
+         system: function(oU, yU) {
+           for (var qU = 0; qU < yU.length; qU++) {
+             var RU = yU[qU],
+               DU = RU.RP ?? UU.RP,
+               kU = RU.position,
+               MU = RU.FRU;
+             kU[0] = MU[0] + DU[0], kU[1] = MU[1] + DU[1], kU[2] = MU[2] + DU[2], VU(RU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L578-L583` → after: `L877-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L877-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L877-L881) · [Before (L578-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L578-L583)

```diff
-     function CX(VV, XV) {
-       return new Date(VV).toLocaleDateString(XV, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+     function VU(UU) {
+       var oU = UU.width / 2,
+         yU = UU.FRU,
+         qU = UU.WDU;
+       qU[0] = yU[0] - oU, qU[1] = yU[1], qU[2] = yU[2] - oU, qU[3] = yU[0] + oU, qU[4] = yU[1] + UU.height, qU[5] = yU[2] + oU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L585` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L883-L884) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L585)

```diff
- 
+   },
+   41191: (UU, oU, yU) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L587-L723` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L886) · [Before (L587-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L587-L723)

```diff
-       var XV;
-       let {
-         showing: PV,
-         className: tV
-       } = VV;
-       const {
-         t: pV,
-         selectedLanguage: fV
-       } = (0, gV.F)(), {
-         subscription: jV,
-         loadFailed: cV,
-         busy: kV,
-         errorKey: LV,
-         change: TV,
-         openManagePage: wV
-       } = sX(PV);
- ... (121 more removed lines; see GitHub link above)
+       var oU = "dnU";
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L725-L728` → after: `L888-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L888-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L888-L987) · [Before (L725-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L725-L728)

```diff
-         text: XV(bV, {
-           date: kV
-         }),
-         manageUrl: TV
+         name: oU,
+         order: 99,
+         state: {
+           time: 100.1
+         },
+         JG: null,
+         pB: null,
+         system: function(yU, qU) {
+           for (var RU = 0; RU < qU.length; RU++) {
+             var DU = qU[RU];
+             DU.time -= yU, DU.time < 0 && UU.YG.U_(DU.I5, oU)
+           }
+         }
+       }
+     }
+     yU.r(oU), yU.d(oU, {
+ ... (84 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L731-L735` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L990-L991) · [Before (L731-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L731-L735)

```diff
-     var KX = PV(1369),
-       rX = PV(36308),
-       WX = PV(1763),
-       dX = PV(4245),
-       aX = PV(3679);
+     var hU = yU(41297);
+     let PU;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L738-L772` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L994) · [Before (L738-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L738-L772)

```diff
-       let {
-         showing: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), {
-         data: tV,
-         failed: pV
-       } = (0, OX.f)(dX.f, XV);
-       return 0 === (null === tV || void 0 === tV ? void 0 : tV.length) || null === tV && !pV ? null : (0, bV.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
-         children: [(0, bV.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: PV("paymentHistory:title")
-         }), null === tV && pV && (0, bV.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
- ... (19 more removed lines; see GitHub link above)
+       PU = UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L774-L779` → after: `L996-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L996-L998) · [Before (L774-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L774-L779)

```diff
-     var zX = PV(11041),
-       uX = PV(1403),
-       vX = PV(1351),
-       DX = PV(1551),
-       BX = PV(396),
-       QX = PV(3878);
+     var mU = {
+       XnU: 10
+     };
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L781-L783` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1000-L1002) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L781-L783)

```diff
-       appStore: {
-         name: pX.appStore,
-         ...BX.Ub.appStore
+       physics: {
+         mT: yU(41186),
+         server: !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L785-L787` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1004-L1006) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L785-L787)

```diff
-       googlePlay: {
-         name: pX.googlePlay,
-         ...BX.Ub.googlePlay
+       position: {
+         mT: yU(41179),
+         server: !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L789-L792` → after: `L1008-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1008-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1008-L1026) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L789-L792)

```diff
-       discord: {
-         name: pX.discord,
-         ...BX.Ub.discord
-       }
+       vT: {},
+       dnU: {
+         mT: yU(41191),
+         server: !0
+       },
+       collideEntities: {
+         mT: yU(41194),
+         server: !0
+       },
+       collideTerrain: {
+         mT: yU(41258),
+         server: !0
+       },
+       jqU: {},
+       rG: {
+         mT: yU(41266),
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L794-L828` → after: `L1028-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1028-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1028-L1169) · [Before (L794-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L794-L828)

```diff
- 
-     function hX(VV) {
-       let {
-         warning: XV,
-         subscriptions: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return null !== PV && 0 === PV.length ? (0, bV.jsx)(bV.Fragment, {
-         children: tV(XV)
-       }) : (0, bV.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [tV(XV), null === PV && (0, bV.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: tV("auth:deleteAccountSubscriptionsLoadFailed")
- ... (19 more removed lines; see GitHub link above)
+     class wU extends(RU()) {
+       constructor(UU, oU) {
+         super(), this.Lh = UU, this.opts = Object.assign({}, mU, oU), this.names = {}, this.EnU({
+           vT: yU(41275),
+           jqU: yU(41279),
+           mesh: yU(41283)
+         }), this.vG = new TU(this), this.WnU()
+       }
+       EnU(UU) {
+         var oU = {
+           vT: this.opts.XnU
+         };
+         const yU = {
+           ...CU
+         };
+         for (const qU in UU) yU[qU] = {
+ ... (126 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L832-L905` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1172-L1175) · [Before (L832-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L832-L905)

```diff
-     function GX(VV) {
-       let {
-         showing: XV
-       } = VV;
-       const {
-         userContext: PV,
-         isUserContextUpdating: pV
-       } = (0, eV.d)(), {
-         t: fV
-       } = (0, gV.F)(), [IV, SV] = (0, tV.useState)(!1), [jV, cV] = (0, tV.useState)(null), kV = (0, tV.useRef)(XV);
-       (0, tV.useEffect)((() => (kV.current = XV, () => {
-         kV.current = !1
-       })), [XV]);
-       const LV = pV || IV;
-       return (0, bV.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
- ... (58 more removed lines; see GitHub link above)
+     function KU(UU, oU, yU, qU, RU) {
+       var DU = UU[oU] + yU,
+         VU = UU[oU] + qU;
+       Math.abs(DU - Math.round(DU)) < .002 && (UU[oU] += .002), Math.abs(VU - Math.round(VU)) < .001 && (UU[oU] -= .001)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L909-L921` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1180) · [Before (L909-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L909-L921)

```diff
-       return (0, iV.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : VV ? "auth:deleteAccountLossWarning" : XV ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
-     }
-     async function NX(VV) {
-       try {
-         const {
-           accountCreatedAt: XV
-         } = await (0, PX.i)(JV.e.getPlayerProfile(VV, {
-           lowerCaseName: VV.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== XV && Date.now() - XV >= 7 * NV.j
-       } catch (XV) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", XV), !0
-       }
+       return !(UU[0] > oU[3]) && (!(UU[1] > oU[4]) && (!(UU[2] > oU[5]) && (!(UU[3] < oU[0]) && (!(UU[4] < oU[1]) && !(UU[5] < oU[2])))))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L923-L925` → after: `L1182-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1182-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1182-L1206) · [Before (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L923-L925)

```diff
-     var RX = PV(5422),
-       MX = PV(5433),
-       AX = PV(5431);
+     let lU = !1
+   },
+   40281: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => Co,
+       h: () => ao,
+       i: () => ho,
+       l: () => po,
+       n: () => ko,
+       q: () => Mo,
+       r: () => no,
+       t: () => Vo,
+       x: () => Zo,
+       A: () => Oo,
+       B: () => To,
+       E: () => Po
+ ... (9 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L927-L986` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1208-L1209) · [Before (L927-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L927-L986)

```diff
-     function yX(VV) {
-       let {
-         showing: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), {
-         data: tV,
-         failed: pV
-       } = (0, OX.f)(RX.c, XV), fV = null === tV ? null : (0, RX.f)(tV);
-       return (0, bV.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, bV.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: PV("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === fV && !pV && (0, bV.jsx)(FV.d, {}), null === fV && pV && (0, bV.jsxs)("div", {
- ... (44 more removed lines; see GitHub link above)
+     function nU(UU, oU, yU) {
+       if (UU === kU[0] && oU === kU[1] && yU === kU[2]) return !1;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L988-L1053` → after: `L1211-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1211-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1211-L1222) · [Before (L988-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L988-L1053)

```diff
-         t: jV,
-         selectedLanguage: cV
-       } = (0, gV.F)(), {
-         hideSocialLocationFrom: kV
-       } = (0, rV.k)(["hideSocialLocationFrom"]), LV = (0, mV.usePurchasesAllowed)(), TV = (0, zX.j)();
-       (0, HV.k)();
-       const wV = (0, nV.c)(),
-         {
-           userContext: sV,
-           isUserContextUpdating: YV
-         } = (0, eV.d)(),
-         [CV, lV] = (0, tV.useState)(null !== (XV = sV.getPlayerName()) && void 0 !== XV ? XV : ""),
-         [EV, WV] = (0, tV.useState)(null),
-         dV = (0, NV.wc)((0, gV.u)(cV.code, "general:timeLeft"), sV.superRankInfo),
-         yV = null === (PV = FX(pV)) || void 0 === PV ? void 0 : PV.text,
-         VX = Date.now(),
- ... (50 more removed lines; see GitHub link above)
+         gT: qU,
+         KT: RU
+       } = MU, DU = qU.bUU(UU, oU, yU);
+       if (RU.xUU(DU)) return !1;
+       const VU = RU.PyU(DU) ? 1 : 0,
+         nU = 0 === ZU && 1 === VU;
+       return ZU = VU, nU
+     }
+     const TU = [0, 0, 0],
+       hU = [0, 0, 0];
+     let PU = [];
+     const pU = [0, 0, 0];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1055-L1056` → after: `L1224-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1224-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1224-L1249) · [Before (L1055-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1055-L1056)

```diff
-       function oX(VV) {
-         VV !== CV && ((0, oV.m)(VV) ? (VV = (0, oV.q)(VV), WV(jV("homePage:nameCharacters"))) : WV(null), eX.current && (eX.current.value = VV), lV(VV))
+     function mU(UU) {
+       return UU.FoU(UU.camera.moU(pU), pU),
+         function(UU, oU, yU, qU, RU) {
+           for (let DU = 0; DU < 3; DU++) {
+             const RU = yU[DU],
+               MU = yU[DU + 3],
+               ZU = qU[DU] > 0 ? MU : qU[DU] < 0 ? RU : (RU + MU) / 2;
+             VU[DU] = oU[DU] + ZU - UU[DU], kU[DU] = oU[DU]
+           }
+           const TU = Math.hypot(VU[0], VU[1], VU[2]);
+           if (!(TU > 0 && Number.isFinite(TU))) return !1;
+           MU = RU, ZU = -1;
+           const hU = !!DU()(nU, UU, VU, TU);
+           return MU = null, hU
+         }(pU, TU, PU, hU, UU)
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1058-L1075` → after: `L1251-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1251-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1251-L1263) · [Before (L1058-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1058-L1075)

```diff
-       return (0, tV.useEffect)((() => (!0 === pV ? (clearInterval(YX.current), YX.current = setInterval(wV, 1e3)) : clearInterval(YX.current), () => {
-         clearInterval(YX.current)
-       })), [pV, wV]), (0, tV.useEffect)((() => {
-         var VV;
-         lV(null !== (VV = sV.getPlayerName()) && void 0 !== VV ? VV : "")
-       }), [sV]), (0, tV.useEffect)((() => {
-         if (!pV || !BX || YV) return;
-         let VV = !1;
-         return DX(!0), uX([]), JV.e.getPlayerProfile(sV, {
-           lowerCaseName: sV.getPlayerName().toLowerCase()
-         }).then((XV => {
-           VV || uX(XV.socialLinks)
-         })).catch((VV => {
-           console.error("Failed to load social links", VV)
-         })).finally((() => {
-           VV || DX(!1)
- ... (2 more removed lines; see GitHub link above)
+       get size() {
+         return this.pending.length
+       }
+       add(UU) {
+         this.pending.push(UU)
+       }
+       flush() {
+         const UU = this.pending;
+         let oU = 0;
+         try {
+           for (; oU < UU.length;) UU[oU++].flushQueued()
+         } finally {
+           oU < UU.length && UU.copyWithin(0, oU), UU.length -= oU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1077-L1305` → after: `L1265-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1265-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1265-L1278) · [Before (L1077-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1077-L1305)

```diff
-       }), [pV, BX, YV, sV]), (0, bV.jsxs)("div", {
-         className: "SettingsMenuRightInner AccountSettings",
-         children: [fV && (0, bV.jsx)("div", {
-           className: "AccountSettingsInGameWarning",
-           children: jV("settingsMenu:accountSettingsInGameWarning")
-         }), (0, bV.jsxs)("div", {
-           ref: sX,
-           className: IV()("AccountSettingsLockable", {
-             AccountSettingsLocked: fV
-           }),
-           "data-pad-ignore": fV || void 0,
-           children: [(0, bV.jsxs)("div", {
-             className: "SettingBox SetAccountNameDiv SmallTextLight",
-             children: [(0, bV.jsxs)("div", {
-               className: "AccountSettingsLabel AccountSettingsNameLabel",
-               children: [jV("homePage:discordNamePopupTitle"), (0, bV.jsxs)(QV.LinkPreserveSearch, {
- ... (213 more removed lines; see GitHub link above)
+       }
+       clear() {
+         this.pending.length = 0
+       }
+     }
+ 
+     function aU(UU, oU, yU, qU, RU, DU) {
+       if ("number" !== typeof yU) {
+         for (let qU = 0; qU < yU.length; qU++)
+           if (!OU(UU[oU + qU], yU[qU])) return !1;
+         return !0
+       }
+       return !!OU(UU[oU], yU) && (void 0 === qU || !!OU(UU[oU + 1], qU) && (void 0 === RU || !!OU(UU[oU + 2], RU) && (void 0 === DU || OU(UU[oU + 3], DU))))
+     }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1308` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1281-L1282) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1308)

```diff
-       return VV ? XV ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
+       const yU = Math.fround(oU);
+       return UU === yU && (0 !== yU || 1 / UU === 1 / yU)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1317-L1326` → after: `L1285-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1285-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1285-L1289) · [Before (L1317-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1317-L1326)

```diff
-     function fP() {
-       const {
-         t: VV
-       } = (0, gV.F)();
-       return (0, PP.h)("localPlayerAlive") ? (0, bV.jsx)(tP.b, {
-         icon: "camera-alt",
-         title: VV("screenshotMode:title"),
-         sub: VV("screenshotMode:entrySub"),
-         onClick: pP.d
-       }) : null
+     function JU(UU, oU, yU, qU) {
+       const RU = UU.getBuffer();
+       if (!RU || !UU.isUpdatable()) return;
+       const DU = UU._engine;
+       DU.Om >= 2 ? (GU(DU, RU, oU, yU, qU), YU(DU)) : UU.updateDirectly(oU.subarray(yU, qU), yU)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1344-L1595` → after: `L1292-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1292-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1292-L1293) · [Before (L1344-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1344-L1595)

```diff
-         function cV(VV) {
-           const XV = new Intl.DisplayNames([VV], {
-             type: "language"
-           }).of(VV);
-           return XV.charAt(0).toUpperCase() + XV.slice(1)
-         }
-         return SV && (jV = "settingsMenu:showCoordinatesHidden", ZV = "settingsMenu:showChunkCoordinatesHidden"), (0, bV.jsxs)("div", {
-           className: "SettingsMenuRightInner",
-           children: [XV && UV.featureFlags.canUseInviteLinks && (0, bV.jsxs)("div", {
-             className: "SettingBox",
-             children: [(0, bV.jsx)("div", {
-               className: "SettingsMenuInviteHeader",
-               children: PV("settingsMenu:inviteLink")
-             }), (0, bV.jsx)(mX.d, {})]
-           }), (0, bV.jsxs)("div", {
-             className: "SettingBox",
- ... (236 more removed lines; see GitHub link above)
+     function GU(UU, oU, yU, qU, RU) {
+       UU.bindArrayBuffer(oU), UU._gl.bufferSubData(UU._gl.ARRAY_BUFFER, qU * Float32Array.BYTES_PER_ELEMENT, yU, qU, RU - qU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1599-L1608` → after: `L1297-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1297-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1297-L1333) · [Before (L1599-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1599-L1608)

```diff
-       return async function(VV) {
-         if (VV.remindersOn || (0, rV.e)(rV.b.get("gameState"))) return null;
-         const XV = await YP();
-         if (null !== sP.l.getItem(XV)) return null;
-         const [PV, tV] = await Promise.all([(0, bP.f)().catch((VV => (console.error("Couldn't tell whether this device can take push notifications:", VV), null))), CP()]);
-         if (null === PV && !tV) return null;
-         if (null !== PV && ((0, nP.c)() || (0, bP.h)())) return null;
-         return {
-           askedKey: XV,
-           requester: PV
+       UU._cachedVertexBuffers = null
+     }
+     class QU {
+       constructor(UU) {
+         this.engine = UU, this.pages = []
+       }
+       static forEngine(UU) {
+         const oU = UU;
+         if (!(oU.Om >= 2) || !AU.test(oU.getGlInfo().renderer)) return null;
+         let yU = HU.get(UU);
+         if (!yU) {
+           const qU = new QU(oU);
+           yU = qU, HU.set(UU, qU);
+           const RU = UU.Xp.add((() => {
+             for (const UU of qU.pages) UU.restore()
+           }));
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1610` → after: `L1335-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1335-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1335-L1352) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1610)

```diff
-       }(VV).catch((VV => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", VV), null)))
+       }
+       release(UU) {
+         const oU = UU.page;
+         oU.give(UU.start, UU.size), oU.JT() && (this.pages[0] !== oU || oU.data.length > 65536) && (oU.dispose(), this.pages.splice(this.pages.indexOf(oU), 1))
+       }
+       servesEngine(UU) {
+         return UU === this.engine
+       }
+       upload() {
+         for (const UU of this.pages) UU.upload()
+       }
+       get pageCount() {
+         return this.pages.length
+       }
+       dispose() {
+         for (const UU of this.pages) UU.dispose();
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1613-L1614` → after: `L1357-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1357-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1357-L1361) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1613-L1614)

```diff
-     function CP() {
-       return (0, cP.e)().then((VV => VV.app + VV.browser + VV.msnPlay > 0), (VV => (console.error("Couldn't tell where push notifications reach this account:", VV), !0)))
+     function bU(UU, oU, yU, qU, RU) {
+       if (!(RU <= qU)) {
+         if (oU < 0 || oU + (RU - qU) > UU.size) throw new Error(`ThinInstanceArena: write of ${RU-qU} floats at ${oU} overruns a ${UU.size}-float slot`);
+         UU.page.write(UU.start + oU, yU, qU, RU)
+       }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1616-L1624` → after: `L1363-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1363-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1363-L1416) · [Before (L1616-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1616-L1624)

```diff
-     async function lP(VV) {
-       const XV = (0, wP.s)({
-           remindersOn: !0
-         }),
-         PV = null === VV ? Promise.resolve() : VV(),
-         [tV, pV] = await Promise.allSettled([XV, PV]);
-       "rejected" === tV.status && console.error("Failed to turn on Lucky Skin Block reminders:", tV.reason), "rejected" === pV.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", pV.reason), "rejected" !== tV.status && "rejected" !== pV … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
+     class xU {
+       constructor(UU, oU) {
+         this.engine = UU, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(oU), this.free = [0, oU], this.buffer = new((0, sU.c)().ArenaBuffer)(UU, this.data, !1, 0, !1, !0)
+       }
+       take(UU) {
+         const oU = this.free;
+         for (let yU = 0; yU < oU.length; yU += 2)
+           if (oU[yU + 1] >= UU) {
+             const qU = oU[yU];
+             return oU[yU + 1] === UU ? oU.splice(yU, 2) : (oU[yU] += UU, oU[yU + 1] -= UU), qU
+           } return -1
+       }
+       give(UU, oU) {
+         const yU = this.free;
+         let qU = 0;
+         for (; qU < yU.length && yU[qU] < UU;) qU += 2;
+ ... (38 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1626-L1637` → after: `L1418-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1418-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1418-L1433) · [Before (L1626-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1626-L1637)

```diff
-     const EP = {
-         toastAndTray: {
-           label: "notificationSettings:friendRequestsAll",
-           info: "notificationSettings:friendRequestsAllInfo"
-         },
-         trayOnly: {
-           label: "notificationSettings:friendRequestsQuiet",
-           info: "notificationSettings:friendRequestsQuietInfo"
-         },
-         off: {
-           label: "notificationSettings:friendRequestsOff",
-           info: "notificationSettings:friendRequestsOffInfo"
+     const NU = "matrix";
+     class zU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         let VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         this.callbacks = oU, this.initialCapacity = yU, this.capacityIsConst = qU, this.strides = RU, this.flushQueue = DU, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
+         const kU = UU.n_(),
+           MU = zU.tempVector.set(Math.abs(kU.minimum.x), Math.abs(kU.minimum.y), Math.abs(kU.minimum.z));
+         if (MU.maximizeInPlaceFromFloats(Math.abs(kU.maximum.x), Math.abs(kU.maximum.y), Math.abs(kU.maximum.z)), this.bounds = {
+             sphere: {
+               radius: MU.length()
+             }
+           }, UU.Wp = !0, UU.ZC = !1, UU.cRU = !0, UU.Um = !0, UU.KJ(!1), this.setPickable(!1), yU < 1 || !Number.isInteger(yU)) throw new Error(`Capacity must be a positive integer, not ${yU}`);
+         for (const ZU in this.strides) {
+           const UU = this.strides[ZU];
+           if (UU < 1 || UU > 16 || !Number.isInteger(UU)) throw new Error(`Invalid stride for ${ZU}, expected a positive integer <= 16, not ${UU}`);
+           this.tempBuffers[ZU] = new Float32Array(UU)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1639-L1647` → after: `L1435-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1435-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1435-L1453) · [Before (L1639-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1639-L1647)

```diff
-       },
-       OP = {
-         remindersOn: {
-           label: "dailyDrop:settingReminders",
-           reportAs: "reminders"
-         },
-         hidden: {
-           label: "dailyDrop:settingHide",
-           reportAs: "hidden"
+         this.meshVariations[zU.DEFAULT_MESH_VARIATION_NAME] = new vU(UU, yU, qU, this.strides, DU, this.arena)
+       }
+       instantiate(UU) {
+         const oU = this.nextId++,
+           yU = this.meshVariations[zU.DEFAULT_MESH_VARIATION_NAME];
+         return yU.registerThinInstance(oU), this.idToMetadata[oU] = {
+           objectId: UU,
+           meshVariation: yU
+         }, oU
+       }
+       delete() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         for (const qU of oU) {
+           const UU = this.idToMetadata[qU];
+           if (void 0 === UU) throw new Error(`ThinInstanceMesh.remove: ${qU} not found`);
+           const {
+ ... (3 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1649-L1687` → after: `L1455-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1455-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1455-L1459) · [Before (L1649-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1649-L1687)

```diff
-       };
- 
-     function FP(VV) {
-       let {
-         setting: XV,
-         value: PV
-       } = VV;
-       const {
-         t: pV
-       } = (0, gV.F)(), fV = (0, kP.b)(), [SV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(!1), [kV, LV] = (0, tV.useState)(null);
-       return (0, tV.useEffect)((() => {
-         "remindersOn" === XV && (0, bP.f)().then((VV => {
-           fV.current && LV((() => VV))
-         }), (VV => {
-           console.error("Couldn't tell whether this device can take push notifications:", VV)
-         }))
- ... (23 more removed lines; see GitHub link above)
+       }
+       clear() {
+         this.nextId = 0;
+         for (const UU in this.meshVariations) {
+           this.meshVariations[UU].clear()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1689` → after: `L1461-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1461-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1461-L1564) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1689)

```diff
-       })
+         for (const UU in this.idToMetadata) delete this.idToMetadata[UU]
+       }
+       has(UU) {
+         return void 0 !== this.idToMetadata[UU]
+       }
+       count() {
+         let UU = 0;
+         for (const oU in this.meshVariations) {
+           UU += this.meshVariations[oU].numRegisteredThinInstances()
+         }
+         return UU
+       }
+       KJ(UU, oU) {
+         if ("boolean" !== typeof oU) throw new Error(`ThinInstanceMesh.setEnabled: ${UU} given ${oU}, not a boolean`);
+         const yU = this.idToMetadata[UU];
+         if (void 0 === yU) throw new Error(`ThinInstanceMesh.setEnabled: ${UU} not found`);
+ ... (88 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1691-L1776` → after: `L1566-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1566-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1566-L1602) · [Before (L1691-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1691-L1776)

```diff
-     const KP = (0, tV.memo)((function() {
-       const {
-         t: VV
-       } = (0, gV.F)(), {
-         clientEscMenuOptions: XV
-       } = (0, rV.k)(["clientEscMenuOptions"]), {
-         userContext: PV
-       } = (0, eV.d)(), tV = PV.dailyDrop;
-       return (0, bV.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [UV.featureFlags.useSocialFeatures && (0, bV.jsx)(KV.d, {
-           label: VV("notificationSettings:friendRequests"),
-           options: jP.e.map((XV => ({
-             value: XV,
-             label: VV(EP[XV].label)
-           }))),
- ... (70 more removed lines; see GitHub link above)
+     zU.DEFAULT_MESH_VARIATION_NAME = "__DEFAULT__", zU.tempVector = new CU.cp;
+     class vU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         var VU, kU, MU;
+         this.mesh = UU, this.capacityIsConst = yU, this.strides = qU, this.flushQueue = RU, this.arena = DU, this.isEnabled = !1, this.batch = void 0, this.baseOffsets = {}, this.interleavedBuffer = null, this.OyU = void 0, this.matrixSlot = null, this.interleavedSlot = null, thi … [truncated]
+         const ZU = this.mesh.Ep();
+         this.OyU = null !== (VU = null === (kU = (MU = ZU).JyU) || void 0 === kU ? void 0 : kU.call(MU, this.mesh, this.batch.kinds)) && void 0 !== VU ? VU : null;
+         const nU = this.OyU ? null : ZU,
+           TU = null === nU || void 0 === nU ? void 0 : nU.Xp.add((() => {
+             this.markAllForUpload()
+           }));
+         this.mesh.fW.addOnce((() => {
+           var UU, oU;
+           null === nU || void 0 === nU || nU.Xp.remove(null !== TU && void 0 !== TU ? TU : null), this.releaseSlots(), null === (UU = this.interleavedBuffer) || void 0 === UU || UU.dispose(), null === (oU = this.OyU) || void 0 === oU || oU.release(), (0, eU.k)(this.batch)
+         })), this.baseOffsets[NU] = 0;
+         for (const {
+ ... (21 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1778-L1796` → after: `L1604-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1604-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1604-L1801) · [Before (L1778-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1778-L1796)

```diff
-           }, PV)
-         }))
-       })
-     }
-     var qP = PV(701),
-       GP = PV(5607);
-     const JP = new Map([
-       ["chunkHorizAddDist", "horizontal"],
-       ["chunkVertAddDist", "vertical"]
-     ]);
- 
-     function NP(VV) {
-       return JP.has(VV) ? CV.gameBridge.lookup("vU", null) : null
-     }
- 
-     function RP(VV) {
- ... (3 more removed lines; see GitHub link above)
+             of this.batch.kinds) {
+             const RU = this.interleavedBuffer.createVertexBuffer(UU, oU, qU, yU, !0);
+             RU.hashCode += RU.byteOffset * 2 ** 24, this.babylon.setVerticesBuffer(RU)
+           }
+         }
+       }
+       get babylon() {
+         if ((0, FU.d)(this.mesh)) throw new Error(`${this.mesh.name}: a handle has no Babylon buffers`);
+         return this.mesh
+       }
+       arrayOf(UU) {
+         return UU === NU ? this.batch.matrices : this.batch.attributes
+       }
+       elementStart(UU, oU) {
+         return UU * (oU === NU ? this.strides[NU] : this.batch.rowStride) + this.baseOffsets[oU]
+       }
+ ... (182 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1799-L1808` → after: `L1804-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1804-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1804-L1805) · [Before (L1799-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1799-L1808)

```diff
-     function MP(VV, XV) {
-       if ("useTouchControls" === VV) return void(0, GP.c)(XV);
-       VV in rV.b.get("clientEscMenuOptions") && rV.b.setClientEscMenuOptions({
-         [VV]: XV
-       });
-       const PV = NP(VV);
-       null !== PV && CV.gameBridge.send("setChunkAddDistance", {
-         ...PV,
-         [JP.get(VV)]: XV
-       }), sP.l.setItem(VV, XV)
+     function tU(UU, oU, yU) {
+       if (yU !== oU) throw new Error(`Value length ${yU} does not match stride ${oU} for kind ${UU}`)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1810-L1908` → after: `L1807-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1807-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1807-L1839) · [Before (L1810-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L1810-L1908)

```diff
-     var AP = PV(5724),
-       yP = PV(36353);
- 
-     function xP() {
-       var VV;
-       const {
-         t: XV
-       } = (0, gV.F)(), {
-         clientEscMenuOptions: PV
-       } = (0, rV.k)(["clientEscMenuOptions"]), [pV, fV] = (0, tV.useState)(!1), [IV, SV] = (0, tV.useState)(!1), jV = () => {
-         fV((0, yP.q)()), SV((0, AP.d)("pixelScale"))
-       };
-       let ZV;
-       if ((0, tV.useEffect)((() => (jV(), (0, yP.z)(jV))), []), (0, ZP.f)("appManagerUpdated|clientEscMenuOptions", jV), qP.F) {
-         ZV = PV.pixelSmoothing && (IV || pV) ? (0, bV.jsx)(HP, {
-           on: !IV
- ... (83 more removed lines; see GitHub link above)
+     var gU = yU(40392);
+     class LU {
+       constructor() {
+         this.count = 0, this.spheres = new Float64Array(256), this.ids = new Int32Array(64), this.flags = new Uint8Array(64), this.planes = new Float64Array(24), this.changed = []
+       }
+       add(UU) {
+         this.count === this.ids.length && this.grow();
+         const oU = this.count++;
+         return this.ids[oU] = UU, this.flags[oU] = 0, this.spheres.fill(0, 4 * oU, 4 * oU + 4), oU
+       }
+       remove(UU) {
+         const oU = --this.count;
+         return UU === oU ? -1 : (this.ids[UU] = this.ids[oU], this.flags[UU] = this.flags[oU], this.spheres.copyWithin(4 * UU, 4 * oU, 4 * oU + 4), this.ids[UU])
+       }
+       clear() {
+         this.count = 0
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2177-L2261` → after: `L1842-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1842-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1842-L1852) · [Before (L2177-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2177-L2261)

```diff
-           min: fV,
-           max: IV,
-           step: SV
-         } = jt.d[VV];
-         return (0, bV.jsx)(KV.f, {
-           name: PV,
-           min: fV,
-           max: IV,
-           step: SV,
-           initValue: XV[VV],
-           format: tV,
-           onChange: XV => {
-             pV(VV, XV)
-           }
-         }, VV)
-       }, IV = (VV, PV, fV) => (0, bV.jsx)(gt.c, {
- ... (69 more removed lines; see GitHub link above)
+           spheres: yU,
+           flags: qU,
+           ids: RU,
+           changed: DU
+         } = this;
+         DU.length = 0;
+         for (let VU = 0; VU < this.count; VU++) {
+           const UU = qU[VU];
+           0 !== (1 & UU) && this.inPlanes(yU, 4 * VU) === (0 !== (2 & UU)) && DU.push(RU[VU])
+         }
+         return DU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2263-L2287` → after: `L1854-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1854-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1854-L1874) · [Before (L2263-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2263-L2287)

```diff
-     }
- 
-     function Ot(VV) {
-       return {
-         ...(() => {
-           switch (VV) {
-             case "sky":
-               return {
-                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
-               };
-             case "grass":
-               return Et(et);
-             case "stone":
-               return Et(st);
-             case "sand":
-               return Et(Yt);
- ... (9 more removed lines; see GitHub link above)
+       inFrustum(UU) {
+         return this.inPlanes(this.spheres, 4 * UU)
+       }
+       inPlanes(UU, oU) {
+         const yU = UU[oU],
+           qU = UU[oU + 1],
+           RU = UU[oU + 2],
+           DU = -UU[oU + 3],
+           VU = this.planes;
+         for (let kU = 0; kU < 24; kU += 4)
+           if (VU[kU] * yU + VU[kU + 1] * qU + VU[kU + 2] * RU + VU[kU + 3] < DU) return !1;
+         return !0
+       }
+       grow() {
+         const UU = 2 * this.ids.length,
+           oU = new Float64Array(4 * UU);
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2290-L2475` → after: `L1877-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1877-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1877-L1886) · [Before (L2290-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2290-L2475)

```diff
- 
-     function Ft(VV) {
-       return Object.freeze({
-         ...jt.f,
-         style: "shapes",
-         outline: 1,
-         lines: !1,
-         ...VV
-       })
-     }
-     const Kt = [{
-         id: "default",
-         settings: jt.f
-       }, {
-         id: "cross",
-         settings: Ft({
- ... (170 more removed lines; see GitHub link above)
+     var IU = yU(40077),
+       BU = yU(39975);
+     let jU = 0,
+       SU = new Uint32Array(64),
+       dU = new Uint32Array(64),
+       uU = new Float64Array(64);
+     class XU {
+       constructor(UU, oU) {
+         this.kC = UU, this.callbacks = oU, this.nextObjectId = 0, this.nextThinMeshIndex = 0, this.types = {}, this.groups = {}, this.namedNodes = {}, this.nodeNames = {}, this.thinMeshes = [], this.flushQueue = new rU, this.arena = void 0, this.arenaEnabledSeen = !0, this.object … [truncated]
+           this.updateDirtyNodes(), this.cullObjects(), this.flushBuffersToGpu(), this.recordSceneStats()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2518-L2572` → after: `L1889-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1889-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1889-L1941) · [Before (L2518-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2518-L2572)

```diff
-     }
- 
-     function Dt(VV) {
-       let {
-         settings: XV,
-         touch: PV,
-         backdrop: tV,
-         className: pV,
-         children: fV,
-         label: SV
-       } = VV;
-       const gV = vt(XV, ".CrosshairStageControls");
-       return (0, bV.jsxs)("div", {
-         className: IV()("CrosshairStage", pV),
-         style: Ot(tV),
-         ...gV.handlers,
- ... (39 more removed lines; see GitHub link above)
+       newObjectType(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+           capacity: 32,
+           capacityIsConst: !1,
+           strides: {
+             matrix: 16
+           },
+           armourStrides: void 0
+         };
+         const qU = [],
+           RU = {},
+           DU = yU.armourStrides ? [] : null,
+           VU = yU.armourStrides ? [] : null,
+           kU = yU.armourStrides ? [] : null,
+           MU = yU.armourStrides ? [] : null,
+           ZU = yU.armourStrides ? [] : null,
+ ... (37 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2574` → after: `L1943-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1943-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1943-L1959) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2574)

```diff
-           return window.addEventListener("popstate", PV), () => {
+         nU(oU, null, null), this.defineType(UU, qU, RU, DU, VU, kU, MU, ZU)
+       }
+       hasType(UU) {
+         return !!this.types[UU]
+       }
+       instantiate(UU) {
+         const oU = this.nextObjectId++,
+           yU = this.getTypeNodes(UU);
+         return this.objectData[oU] = {
+           type: UU,
+           dU: null,
+           pickable: !0,
+           visible: !0,
+           cull: !1,
+           cullSlot: -1,
+           attachmentsVersion: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2576-L2583` → after: `L1961-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1961-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L1961-L2006) · [Before (L2576-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2576-L2583)

```diff
-             window.removeEventListener("popstate", PV), !VV && null !== (XV = window.history.state) && void 0 !== XV && XV[Bt] && window.history.back()
-           }
-         }), [])
-       }(LV);
-       const nV = (0, tV.useRef)(LV);
-       nV.current = LV, (0, tV.useEffect)((() => {
-         function VV(VV) {
-           "Escape" === VV.key && (VV.stopPropagation(), nV.current())
+             const qU = null === UU.thinMeshIndex ? null : this.thinMeshes[UU.thinMeshIndex],
+               RU = UU.matrix.clone(),
+               DU = null === UU.parent ? RU : UU.worldMatrix.clone();
+             return {
+               thinInstanceId: null !== (yU = null === qU || void 0 === qU ? void 0 : qU.instantiate(oU)) && void 0 !== yU ? yU : null,
+               enabled: null !== UU.parent,
+               UVU: !1,
+               position: UU.position.clone(),
+               rotationEuler: UU.rotationEuler.clone(),
+               rotationQuat: UU.rotationQuat.clone(),
+               eulerStale: !1,
+               scale: UU.scale.clone(),
+               matrix: RU,
+               worldMatrix: DU,
+               invWorldMatrix: UU.invWorldMatrix.clone(),
+               invWorldMatrixDirty: UU.invWorldMatrixDirty,
+ ... (30 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2585-L2586` → after: `L2008-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2008-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2008-L2019) · [Before (L2585-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2585-L2586)

```diff
-         return window.addEventListener("keydown", VV, !0), () => {
-           window.removeEventListener("keydown", VV, !0)
+         if (null !== UU) throw UU
+       }
+       clear() {
+         this.nextObjectId = 0, this.nextThinMeshIndex = 0;
+         for (const UU in this.groups) delete this.groups[UU];
+         for (const UU of this.thinMeshes) UU.clear();
+         this.thinMeshes.length = 0, this.flushQueue.clear();
+         for (const UU in this.objectData) {
+           const oU = this.objectData[UU],
+             yU = this.types[oU.type].typeNodes;
+           for (let UU = 0; UU < yU.length; UU++) this.disposeAllTransformNodesInternal(oU.nodes[UU]);
+           delete this.objectData[UU]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2588-L2598` → after: `L2021-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2021-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2021-L2035) · [Before (L2588-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2588-L2598)

```diff
-       }), []);
-       const eV = vt(XV, ".CrosshairFullScreenPanel"),
-         [sV, YV] = (0, tV.useState)(!0),
-         UV = sV && cV;
-       (0, tV.useEffect)((() => {
-         if (UV) return rV.b.set({
-           crosshairGameView: !0
-         }), () => {
-           rV.b.set({
-             crosshairGameView: !1
-           })
+         for (const UU in this.types) delete this.types[UU];
+         this.dirtyCount = 0, this.deferredObjectIds.clear(), this.reachQueue.clear(), this.cullSpheres.clear()
+       }
+       KJ(UU, oU) {
+         this.setNodeEnabled(UU, 0, oU)
+       }
+       setNodeEnabled(UU, oU, yU) {
+         if ("boolean" !== typeof yU) throw new Error(`Object ${UU} node ${oU} given enabled ${yU}, not a boolean`);
+         const qU = this.getObjectData(UU),
+           RU = this.getObjectNode(qU, oU);
+         if (RU.enabled = yU, RU.UVU === yU) return;
+         const DU = this.types[qU.type].typeNodes[oU];
+         if (null !== DU.parent) {
+           const UU = yU && this.getObjectNode(qU, DU.parent).UVU;
+           if (RU.UVU === UU) return
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2600-L2696` → after: `L2037-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2037-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2037-L2342) · [Before (L2600-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2600-L2696)

```diff
-       }), [UV]);
-       const [CV, lV] = (0, tV.useState)(!0);
-       return (0, pV.createPortal)((0, bV.jsxs)("div", {
-         ref: wV,
-         className: "CrosshairFullScreen",
-         style: UV ? void 0 : Ot(fV),
-         ...eV.handlers,
-         children: [(0, bV.jsx)(Wt.c, {
-           settings: XV,
-           touch: PV,
-           inEditor: !0,
-           ...eV.view
-         }), (0, bV.jsxs)("div", {
-           className: IV()("CrosshairFullScreenPanel", {
-             Collapsed: !CV
-           }),
- ... (81 more removed lines; see GitHub link above)
+         if (RU.UVU = yU, 0 === oU && this.updateCullActive(qU), yU && RU.worldStale && this.setDirtyInternal(UU, qU, oU), qU.visible && !qU.cull && (null !== RU.thinInstanceId && this.thinMeshes[DU.thinMeshIndex].KJ(RU.thinInstanceId, yU), this.updateAttachmentsEnabled(RU, yU)),  … [truncated]
+           for (let VU of DU.children) this.updateChildEnabled(UU, VU, qU, yU)
+       }
+       setGroupEnabled(UU, oU, yU) {
+         const qU = this.getObjectData(UU),
+           RU = this.getGroupIndices(qU, oU);
+         for (const DU of RU) this.setNodeEnabled(UU, DU, yU)
+       }
+       PVU(UU, oU) {
+         const yU = this.getObjectData(UU);
+         return this.getObjectNode(yU, oU)
+       }
+       getCulledForEntity(UU, oU) {
+         const yU = this.getObjectData(UU);
+         return yU.cull && yU.dU === oU
+       }
+ ... (290 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2789-L2822` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2345) · [Before (L2789-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2789-L2822)

```diff
-         })]
-       })
-     }
-     var Rt = PV(10610),
-       Mt = PV(1677),
-       At = PV(6438),
-       yt = PV(36410),
-       xt = PV(5478),
-       Ht = PV(2349),
-       mt = PV(36414),
-       Vp = PV(10712),
-       Xp = PV(851);
-     const Pp = (0, tV.memo)((function() {
-       const {
-         clientEscMenuOptions: VV
-       } = (0, rV.k)(["clientEscMenuOptions"]), {
- ... (18 more removed lines; see GitHub link above)
+         this.setForAttachedTransformNodes(qU, oU, yU)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L2824-L3014` → after: `L2347-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2347-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2347-L2354) · [Before (L2824-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L2824-L3014)

```diff
-       return (0, bV.jsxs)("div", {
-         className: "SettingsMenuRightInner ReplayViewerCategory",
-         children: [(0, bV.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, bV.jsx)("div", {
-             className: "ReplayViewerCategoryRecordingRow",
-             children: XV ? (0, bV.jsxs)(bV.Fragment, {
-               children: [(0, bV.jsxs)(ZV.I, {
-                 className: "ReplayViewerCategoryButton",
-                 onClick: nV,
-                 disabled: !LV,
-                 children: [(0, bV.jsx)("span", {
-                   children: "Stop Recording"
-                 }), (0, bV.jsx)(Ht.d, {
-                   noaAction: "recordGame"
-                 })]
- ... (175 more removed lines; see GitHub link above)
+       setForAttachedTransformNodes(UU, oU, yU, qU, RU, DU) {
+         for (const VU of UU.nodes)
+           for (const UU of VU.attachedTransformNodes)
+             for (const VU of UU.getChildMeshes(!1)) {
+               const UU = VU.M_,
+                 kU = null === UU || void 0 === UU ? void 0 : UU[oU];
+               void 0 !== kU && ("number" === typeof kU ? UU[oU] = "number" === typeof yU ? yU : yU[0] : "number" !== typeof yU ? kU.KqU(yU[0], yU[1], yU[2], yU[3]) : kU.KqU(yU, null !== qU && void 0 !== qU ? qU : 0, null !== RU && void 0 !== RU ? RU : 0, null !== DU && void 0 !== … [truncated]
+             }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3016-L3071` → after: `L2356-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2356-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2356-L2374) · [Before (L3016-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3016-L3071)

```diff
-     };
- 
-     function fp() {
-       return Promise.all([PV.e(95), PV.e(155), PV.e(152), PV.e(148)]).then((() => PV(44165))).then((VV => ({
-         default: VV.ShaderPackCategory
-       })), (VV => (console.error("Failed to load the shader pack settings", VV), {
-         default: Ip
-       })))
-     }
- 
-     function Ip() {
-       const {
-         t: VV
-       } = (0, gV.F)();
-       return (0, bV.jsx)("div", {
-         className: "SettingsMenuRightInner",
- ... (40 more removed lines; see GitHub link above)
+       setDirty(UU, oU) {
+         const yU = this.getObjectData(UU);
+         this.getObjectNode(yU, oU);
+         this.setDirtyInternal(UU, yU, oU)
+       }
+       getRestRotation(UU, oU) {
+         return this.types[this.getType(UU)].typeNodes[oU].rotationQuat
+       }
+       getNodeParent(UU, oU) {
+         return this.types[this.getType(UU)].typeNodes[oU].parent
+       }
+       hasNamedNode(UU, oU) {
+         return null !== this.getNamedNodeOrNull(UU, oU)
+       }
+       getNamedNode(UU, oU) {
+         const yU = this.getNamedNodeOrNull(UU, oU);
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3073-L3074` → after: `L2376-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2376-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2376-L2378) · [Before (L3073-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3073-L3074)

```diff
-       });
-       for (let fV = XV.nextNode(); null !== fV; fV = XV.nextNode()) {
+         return yU
+       }
+       getNamedNodeOrNull(UU, oU) {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3076-L3079` → after: `L2380-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2380-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2380-L2413) · [Before (L3076-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3076-L3079)

```diff
-         const VV = (null !== (PV = fV.textContent) && void 0 !== PV ? PV : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== VV) {
-           var tV, pV;
-           return (null !== (tV = null === (pV = VV.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === pV ? void 0 : pV[0]) && void 0 !== tV ? tV : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         const qU = this.getType(UU),
+           RU = this.namedNodes[qU];
+         if (!RU) throw new Error(`Type ${qU} has no named nodes, cannot get named node ${oU}`);
+         return null !== (yU = RU[oU]) && void 0 !== yU ? yU : null
+       }
+       getNodeNames(UU) {
+         const oU = this.getType(UU),
+           yU = this.nodeNames[oU];
+         if (!yU) throw new Error(`Type ${oU} has no named nodes`);
+         return yU
+       }
+       getEntityId(UU) {
+         const oU = this.getObjectData(UU);
+         if (!oU.dU) throw new Error(`Object ${UU} of type ${oU.type} has no entity ID`);
+         return oU.dU
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3082-L3165` → after: `L2416-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2416-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2416-L2424) · [Before (L3082-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3082-L3165)

```diff
-       return ""
-     }
- 
-     function ep(VV, XV) {
-       const PV = Tp(XV).slice(0, 40) || "blank";
-       return `${(Tp(VV.toLowerCase())||"none").slice(0,Math.max(23,gp.X-1-PV.length))}:${PV}`.slice(0, gp.X)
-     }
- 
-     function sp(VV, XV) {
-       const PV = 10 ** XV;
-       return Math.round(VV * PV) / PV
-     }
- 
-     function Yp(VV, XV) {
-       return `${sp(VV,1)}x${sp(XV,1)}`
-     }
- ... (68 more removed lines; see GitHub link above)
+       attachThinObject(UU, oU, yU) {
+         const qU = this.getObjectData(oU),
+           RU = this.getObjectNode(qU, yU),
+           DU = this.getObjectData(UU);
+         null !== DU.parentThinObjectId && this.detachThinObjectInternal(UU, DU), RU.attachedThinObjectIds.push(UU), qU.indicesWithThinObjects.add(yU), qU.attachmentsVersion++;
+         try {
+           this.refreshStaleWorld(qU, yU), this.KJ(UU, this.nodeDrawn(qU, RU))
+         } finally {
+           DU.parentThinObjectId = oU, DU.parentNodeIndex = yU, this.deferredObjectIds.delete(UU), DU.nodes[0].worldMatrix = DU.tempMatrix, this.setDirtyInternal(UU, DU, 0)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3168-L3187` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2428-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2428-L2434) · [Before (L3168-L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3168-L3187)

```diff
-       return PV
-     }
-     var qp = PV(676),
-       Gp = PV(1379),
-       Jp = PV(1768),
-       Np = PV(1999),
-       Rp = PV(4663),
-       Mp = PV(1559),
-       Ap = PV(731);
-     async function yp(VV, XV) {
-       let PV;
-       const tV = new Promise((VV => {
-         PV = setTimeout((() => {
-           VV(!1)
-         }), XV)
-       }));
- ... (4 more removed lines; see GitHub link above)
+       detachThinObject(UU) {
+         const oU = this.getObjectData(UU);
+         if (null === oU.parentThinObjectId) throw new Error(`Object ${UU} is not attached`);
+         this.detachThinObjectInternal(UU, oU)
+       }* iterateAttachedThinObjects(UU, oU) {
+         const yU = this.PVU(UU, oU);
+         for (let qU = yU.attachedThinObjectIds.length - 1; qU >= 0; qU--) yield yU.attachedThinObjectIds[qU]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3189-L3281` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2436-L2446) · [Before (L3189-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3189-L3281)

```diff
-     }
-     var xp = PV(717),
-       Hp = PV(1565),
-       mp = PV(2134);
-     async function Vf(VV) {
-       const XV = ap,
-         tV = (0, Ap.f)(),
-         pV = {
-           build: "" === tV ? String(qp.c) : `${qp.c}+${tV}`,
-           client: qP.v.client,
-           site: iV.siteUsed,
-           userAgent: navigator.userAgent.slice(0, XV.userAgentLength),
-           language: bX.h.get().getCurrentLanguageCode()
-         },
-         fV = (0, xp.peekVisitSessionId)();
-       null !== fV && (pV.visitSessionId = fV);
- ... (77 more removed lines; see GitHub link above)
+       detachAllThinObjects(UU, oU) {
+         const yU = this.getObjectData(UU),
+           qU = this.PVU(UU, oU);
+         try {
+           for (const UU of qU.attachedThinObjectIds) {
+             const oU = this.getAttachedObjectDataOrNull(UU);
+             null !== oU && this.removeThinObjectParent(UU, oU)
+           }
+         } finally {
+           yU.indicesWithThinObjects.delete(oU), qU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(yU)
+         }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3283-L3303` → after: `L2448-L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2448-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2448-L2454) · [Before (L3283-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3283-L3303)

```diff
-     }
- 
-     function Zf() {
-       return null !== ff || null !== tf || performance.now() < If || (ff = (0, Pf.k)(Xf.w).catch((VV => (console.warn("The player reports flag couldn't be read", VV), null))).then((VV => {
-         if (ff = null, null === VV) return void(If = performance.now() + 6e4);
-         const XV = gf();
-         tf = VV, gf() !== XV && jf()
-       }))), gf()
-     }
- 
-     function bf(VV) {
-       const {
-         maxAttachments: XV,
-         contentTypes: PV
-       } = function(VV) {
-         return VV ? {
- ... (5 more removed lines; see GitHub link above)
+       disposeAllThinObjects(UU, oU) {
+         const yU = this.getObjectData(UU),
+           qU = this.PVU(UU, oU);
+         try {
+           this.disposeAllThinObjectsInternal(qU)
+         } finally {
+           yU.indicesWithThinObjects.delete(oU), qU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(yU)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3313-L3368` → after: `L2457-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2457-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2457-L2467) · [Before (L3313-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3313-L3368)

```diff
-     }
- 
-     function kf() {
-       return bf(function() {
-         var VV;
-         const XV = null === (VV = zV.userContextManager.peekCurrentUserContext()) || void 0 === VV ? void 0 : VV.signedInAccountId();
-         return void 0 === XV || null === XV
-       }())
-     }
-     async function Lf(VV, XV) {
-       const PV = new Set,
-         tV = new Set;
-       return await Promise.all(VV.map((async VV => {
-         const pV = XV[VV.index];
-         void 0 === pV || tV.has(VV.index) || (tV.add(VV.index), await async function(VV, XV) {
-           try {
- ... (40 more removed lines; see GitHub link above)
+       attachTransformNode(UU, oU, yU) {
+         const qU = this.getObjectData(oU),
+           RU = this.getObjectNode(qU, yU);
+         if (RU.attachedTransformNodes.push(UU), qU.attachmentsVersion++, this.refreshStaleWorld(qU, yU), UU.KJ(this.nodeDrawn(qU, RU)), RU.tempTransformNode) {
+           if ((0, FU.d)(UU) !== (0, FU.d)(RU.tempTransformNode)) throw new Error(`${UU.name} and ${RU.tempTransformNode.name} are not both handles`)
+         } else if ((0, FU.d)(UU)) RU.tempTransformNode = UU.carrier(`${UU.name}TransformNode`, RU.worldMatrix.m);
+         else {
+           const {
+             kC: oU
+           } = this, yU = !("rootNodes" in oU);
+           RU.tempTransformNode = new((0, sU.c)().TransformNode)(`${UU.name}TransformNode`, yU ? UU.iW() : oU, !yU), yU || (RU.tempTransformNode.parent = oU.rootNodes[0]), RU.tempTransformNode.Z2(), RU.tempTransformNode._worldMatrix = RU.worldMatrix, yU && (RU.tempTransformNode.po … [truncated]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3371-L3380` → after: `L2471-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2471-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2471-L2472) · [Before (L3371-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3371-L3380)

```diff
-       return 429 === VV.httpCode ? {
-         ok: !1,
-         reason: "rateLimited"
-       } : 413 === VV.httpCode || 400 === VV.httpCode ? {
-         ok: !1,
-         reason: "refused",
-         refusal: "invalid"
-       } : {
-         ok: !1,
-         reason: "failed"
+       detachTransformNode(UU, oU, yU) {
+         if (!this.tryDetachTransformNodeInternal(UU, oU, yU)) throw new Error(`Transform node ${UU.name} not found in thin object ${oU} node ${yU}`)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3382-L3393` → after: `L2474-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2474-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2474-L2508) · [Before (L3382-L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3382-L3393)

```diff
-     }
- 
-     function wf(VV) {
-       return (0, zV.postJsonWithMetricsCookiesAndJsonResponse)(`${vX.clientSideServerUrls.indexUrl}/index/player-report/submit`, VV, {
-         retries: 0
-       })
-     }
-     async function nf(VV) {
-       try {
-         if (!1 === tf || pf) return {
-           ok: !1,
-           reason: "disabled"
+       detachTransformNodeIfFound(UU, oU, yU) {
+         this.tryDetachTransformNodeInternal(UU, oU, yU)
+       }
+       gnU(UU) {
+         return this.getObjectData(UU).attachmentsVersion
+       }
+       LnU(UU) {
+         for (const oU of this.getObjectData(UU).nodes)
+           if (oU.attachedTransformNodes.length > 0) return !0;
+         return !1
+       }
+       getAttachedTransformNodes(UU, oU) {
+         return this.PVU(UU, oU).attachedTransformNodes
+       }
+       detachAllTransformNodes(UU, oU) {
+         const yU = this.PVU(UU, oU);
+ ... (19 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3395-L3398` → after: `L2510-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2510-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2510-L2534) · [Before (L3395-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3395-L3398)

```diff
-         const PV = {
-             ...VV,
-             text: VV.text.trim(),
-             files: [...VV.files]
+         for (const VU in this.objectData) {
+           const RU = Number(VU),
+             DU = this.getObjectData(RU);
+           if (!DU.pickable) continue;
+           if (DU.cull && null === DU.parentThinObjectId) {
+             if (!this.inReach(DU, UU, oU, yU)) continue;
+             if (!this.catchUp(RU, DU)) continue
+           }
+           const kU = this.types[DU.type].typeNodes;
+           for (let yU = 0; yU < kU.length; yU++) {
+             const VU = DU.nodes[yU];
+             if (VU.UVU && null !== VU.thinInstanceId) {
+               const DU = kU[yU];
+               this.pickInstance(RU, DU.thinMeshIndex, VU.thinInstanceId, VU, UU, oU, qU)
+             }
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3400-L3406` → after: `L2536-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2536-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2536-L2585) · [Before (L3400-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3400-L3406)

```diff
-           tV = function(VV, XV) {
-             let {
-               kind: PV,
-               category: tV,
-               severity: pV,
-               text: fV,
-               files: IV
+           eId: DU
+         }
+       }
+       defineType(UU, oU, yU, qU, RU, DU, VU, kU) {
+         if (!UU) throw new Error(`Falsy type name: ${UU}`);
+         if (this.hasType(UU)) throw new Error(`Type ${UU} already defined`);
+         this.validateTypeMeshes(UU, oU);
+         let MU = 0;
+         for (const ZU of oU) {
+           const UU = ZU.thinMeshIndex;
+           if (null === UU) continue;
+           const oU = this.thinMeshes[UU],
+             yU = XU.TEMP_SPHERE_SCALE,
+             qU = XU.TEMP_SPHERE_OFFSET;
+           ZU.worldMatrix.decompose(yU, void 0, qU);
+           const RU = Math.max(Math.abs(yU.x), Math.abs(yU.y), Math.abs(yU.z)),
+ ... (34 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3408-L3417` → after: `L2587-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2587-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2587-L2600) · [Before (L3408-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3408-L3417)

```diff
-             if (!(PV in Kp)) return "invalid";
-             if (!Kp[PV].includes(tV)) return "badCategory";
-             if ("bug" === PV && (void 0 === pV || !rp.includes(pV))) return "badSeverity";
-             if (fV.length < XV.minTextLength) return "textTooShort";
-             if (fV.length > XV.maxTextLength) return "textTooLong";
-             if (IV.length > XV.maxFiles) return "tooManyAttachments";
-             for (const SV of IV) {
-               if (!XV.contentTypes.includes(SV.type)) return "attachmentTypeNotAllowed";
-               if (SV.size < 1) return "invalid";
-               if (SV.size > XV.maxFileBytes) return "attachmentTooLarge"
+           if (null !== VU) {
+             if (null !== DU.thinMeshIndex && !this.thinMeshes[DU.thinMeshIndex]) throw new Error(`Node ${RU} of type ${UU} has invalid mesh index ${DU.thinMeshIndex}`);
+             if (RU === VU) throw new Error(`Node ${RU} of type ${UU} cannot be its own parent`);
+             if (RU < VU) throw new Error(`Node ${RU} of type ${UU} is defined before parent ${VU}`);
+             if (VU < 0 || !Number.isInteger(VU)) throw new Error(`Node ${RU} of type ${UU} has invalid parent index ${VU}`);
+             if (null === (qU = oU[VU].children) || void 0 === qU || !qU.includes(RU)) throw new Error(`Node ${RU} of type ${UU} is not listed as a child of parent ${VU}`);
+             if (null !== DU.children) {
+               if (0 === DU.children.length) throw new Error(`Node ${RU} of type ${UU} has a zero-length array at index ${RU} - use null instead`);
+               for (let yU = 0; yU < DU.children.length; yU++) {
+                 const qU = DU.children[yU];
+                 if (qU < 0 || !Number.isInteger(qU) || qU >= oU.length) throw new Error(`Node ${RU} of type ${UU} has invalid child ${qU}`);
+                 const VU = DU.children[yU - 1];
+                 if (yU > 0 && qU <= VU) throw new Error(`Node ${RU} of type ${UU} has children out of order:\n${yU-1}: ${VU}\n${yU}: ${qU}`)
+               }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3419-L3439` → after: `L2602-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2602-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2602-L2809) · [Before (L3419-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3419-L3439)

```diff
-             return null
-           }(PV, kf());
-         if (null !== tV) return {
-           ok: !1,
-           reason: "refused",
-           refusal: tV
-         };
-         const pV = PV.files.map((VV => ({
-             contentType: VV.type,
-             byteLength: VV.size
-           }))),
-           fV = await Vf(PV.game).catch((VV => (console.warn("A player report's context couldn't be read", VV), {}))),
-           IV = {
-             kind: PV.kind,
-             category: PV.category,
-             text: PV.text,
- ... (5 more removed lines; see GitHub link above)
+           } else yU++
+         }
+         if (1 !== yU) throw new Error(`Type ${UU} has ${yU} root nodes, expected 1`)
+       }
+       updateChildEnabled(UU, oU, yU, qU) {
+         const RU = this.getObjectNode(yU, oU),
+           DU = RU.enabled && qU;
+         if (RU.UVU === DU) return;
+         RU.UVU = DU, 0 === oU && this.updateCullActive(yU), DU && RU.worldStale && this.setDirtyInternal(UU, yU, oU);
+         const VU = this.types[yU.type].typeNodes[oU];
+         if (yU.visible && !yU.cull && (null !== RU.thinInstanceId && this.thinMeshes[VU.thinMeshIndex].KJ(RU.thinInstanceId, DU), this.updateAttachmentsEnabled(RU, DU)), VU.children)
+           for (let kU of VU.children) this.updateChildEnabled(UU, kU, yU, DU)
+       }
+       cullObjects() {
+         if (0 !== this.dirtyCount) throw new Error("cullObjects called with dirty matrices - updateDirtyNodes must run first");
+         const UU = this.kC.frustumPlanes;
+ ... (192 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3441-L3442` → after: `L2811-L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2811-L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2811-L2960) · [Before (L3441-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3441-L3442)

```diff
-           SV = await async function(VV) {
-             const XV = hp(VV);
+           this.flushQueue.flush()
+         } finally {
+           var UU;
+           null === (UU = this.arena) || void 0 === UU || UU.upload()
+         }
+       }
+       recordSceneStats() {
+         const UU = window.y;
+         UU && "object" === typeof UU && (UU.mat = this.kC.materials.length, UU.mesh = this.kC.meshes.length, UU.node = this.kC.transformNodes.length, UU.tex = this.kC.textures.length, UU.thin = this.thinMeshes.reduce(((UU, oU) => UU + oU.count()), 0), UU.thinEnabled = this.thinMe … [truncated]
+       }
+       pickInstance(UU, oU, yU, qU, RU, DU, VU) {
+         const kU = this.thinMeshes[oU];
+         if (!kU.getPickable()) return;
+         const MU = XU.TEMP_CANDIDATE_POS,
+           ZU = XU.TEMP_SPHERE_SCALE;
+         qU.worldMatrix.decompose(ZU, void 0, MU);
+ ... (134 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3444` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2962) · [Before (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3444)

```diff
-               return await wf(XV)
+               this.deleteObject(qU, UU)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3446-L3448` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2964) · [Before (L3446-L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3446-L3448)

```diff
-               const tV = hp(VV, 0);
-               if (!(PV instanceof vp.e) || 413 !== PV.httpCode || JSON.stringify(tV) === JSON.stringify(XV)) throw PV;
-               return await wf(tV)
+               oU ??= yU
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3450` → after: `L2966-L2977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2966-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2966-L2977) · [Before (L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3450)

```diff
-           }(IV)
+           }
+         }
+         if (null !== oU) throw oU
+       }
+       detachAllTransformNodesInternal(UU) {
+         var oU;
+         UU.attachedTransformNodes.length = 0, null === (oU = UU.tempTransformNode) || void 0 === oU || oU.dispose(), UU.tempTransformNode = null
+       }
+       disposeAllTransformNodesInternal(UU) {
+         let oU = null;
+         for (const qU of UU.attachedTransformNodes) try {
+           qU.dispose()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3452` → after: `L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2979) · [Before (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3452)

```diff
-           return Tf(XV)
+           oU ??= yU
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3454-L3460` → after: `L2981-L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2981-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L2981-L3000) · [Before (L3454-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3454-L3460)

```diff
-         const gV = !0 === SV.attachmentsRefused,
-           jV = gV ? [] : await Lf(Array.isArray(SV.uploads) ? SV.uploads : [], PV.files);
-         return {
-           ok: !0,
-           reportId: String(SV.reportId),
-           attachmentsFailed: jV.length,
-           attachmentsRefused: gV
+         if (null !== oU) throw oU
+       }
+       setDirtyInternal(UU, oU, yU) {
+         this.queueDirtyObject(UU, oU);
+         const qU = oU.nodes[yU];
+         qU.dirtyQueued || (qU.dirtyQueued = !0, oU.dirtyNodeList[oU.dirtyNodeCount++] = yU), 0 === yU && (null === oU.parentThinObjectId ? this.updateCullSphere(oU) : this.reachQueue.add(this.objectData[oU.parentThinObjectId]))
+       }
+       updateCullSphere(UU) {
+         const oU = UU.nodes[0],
+           yU = this.boundingRadius(UU, this.types[UU.type]);
+         if (null === UU.parentThinObjectId) {
+           const {
+             x: qU,
+             y: RU,
+             z: DU
+           } = oU.position;
+ ... (4 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3462-L3465` → after: `L3002-L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3002-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3002-L3027) · [Before (L3462-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3462-L3465)

```diff
-       } catch (PV) {
-         return console.warn("A player report couldn't be sent", PV instanceof Error ? PV.name : ""), {
-           ok: !1,
-           reason: "failed"
+       }
+       updateAttachmentReach(UU) {
+         const oU = XU.TEMP_REACH_TO_ROOT;
+         if (!gU.c.matInverseToRef(UU.nodes[0].worldMatrix, oU) || !Number.isFinite(oU.m[12] + oU.m[13] + oU.m[14])) return;
+         const yU = XU.TEMP_REACH_NODE,
+           qU = XU.TEMP_REACH_LOCAL,
+           RU = XU.TEMP_REACH_WORLD,
+           DU = XU.TEMP_REACH_STRETCH;
+         let VU = 0;
+         for (const MU of UU.nodes) {
+           if (0 === MU.transformReach && 0 === MU.attachedThinObjectIds.length) continue;
+           gU.c.matMulToRef(oU, MU.worldMatrix, yU);
+           const UU = yU.m;
+           if (MU.transformReach > 0) {
+             WU(UU, DU);
+             const oU = Math.max(Math.abs(DU.x), Math.abs(DU.y), Math.abs(DU.z));
+ ... (10 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3495-L3501` → after: `L3056-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3056-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3056-L3060) · [Before (L3495-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3495-L3501)

```diff
-     function Ff() {
-       const VV = Ef();
-       return null !== VV && null !== Cf && VV !== Cf && rf(), {
-         opened: Uf,
-         owner: null !== VV && void 0 !== VV ? VV : Cf,
-         confirmedSends: lf
-       }
+     function EU(UU, oU, yU, qU) {
+       const RU = 0 !== qU.x ? UU / qU.x : 1,
+         DU = 0 !== qU.y ? oU / qU.y : 1,
+         VU = 0 !== qU.z ? yU / qU.z : 1;
+       return Math.max(Math.abs(RU), Math.abs(DU), Math.abs(VU)) + Math.max(Math.abs(1 - RU), Math.abs(1 - DU), Math.abs(1 - VU))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3505-L3513` → after: `L3064-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3064-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3064-L3107) · [Before (L3505-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3505-L3513)

```diff
-       Uf = function(VV) {
-         let {
-           categories: XV,
-           text: PV,
-           game: tV
-         } = VV;
-         return null === XV.bug && null === XV.feedback && "" === PV && "" === tV
-       }(VV) ? Yf : VV, Cf = null !== XV && void 0 !== XV ? XV : Ef()
-     }
+       let yU = Math.hypot(UU[0], UU[1], UU[2]),
+         qU = Math.hypot(UU[4], UU[5], UU[6]),
+         RU = Math.hypot(UU[8], UU[9], UU[10]);
+       const DU = UU[0] * UU[4] + UU[1] * UU[5] + UU[2] * UU[6],
+         VU = UU[0] * UU[8] + UU[1] * UU[9] + UU[2] * UU[10],
+         kU = UU[4] * UU[8] + UU[5] * UU[9] + UU[6] * UU[10],
+         MU = 1e-6 * (yU * yU + qU * qU + RU * RU);
+       (Math.abs(DU) > MU || Math.abs(VU) > MU || Math.abs(kU) > MU) && (yU = qU = RU = Math.sqrt(yU * yU + qU * qU + RU * RU)), oU.set(yU, qU, RU)
+     }
+     XU.TEMP_RESULT_POS = new BU.q, XU.TEMP_MODEL_POINT = new BU.q, XU.TEMP_CANDIDATE_POS = new BU.q, XU.TEMP_SPHERE_SCALE = new BU.q, XU.TEMP_SPHERE_OFFSET = new BU.q, XU.TEMP_LOCAL_RAY = new IU.g(new BU.q, new BU.q, 1), XU.TEMP_REACH_LOCAL = new BU.e, XU.TEMP_REACH_WORLD = new B … [truncated]
+     var cU = yU(40400),
+       iU = yU(40134),
+       fU = yU(40157);
+     var Uo = yU(40246),
+       oo = yU(40405),
+       yo = yU(40410),
+ ... (28 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3516-L3555` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3110) · [Before (L3516-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3516-L3555)

```diff
-       Uf = Yf, Cf = null
-     }
-     const Wf = {
-         bug: "feedback:kindBug",
-         feedback: "feedback:kindFeedback"
-       },
-       df = {
-         performance: "feedback:bugPerformance",
-         connection: "feedback:bugConnection",
-         gameplay: "feedback:bugGameplay",
-         controls: "feedback:bugControls",
-         graphics: "feedback:bugGraphics",
-         ui: "feedback:bugUi",
-         audio: "feedback:bugAudio",
-         account: "feedback:bugAccount",
-         shop: "feedback:bugShop",
- ... (24 more removed lines; see GitHub link above)
+       this.nTU = !1, this.eId = null, this.yE = null, this[ao] = !1, this[Vo] = void 0, this[ko] = void 0, this[Mo] = void 0, this[Zo] = void 0, this[wU.l] = void 0, this[no] = void 0, this[To] = void 0, this[ho] = void 0, this[Po] = void 0, this[po] = void 0
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3559-L3562` → after: `L3241-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3241-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3241-L3279) · [Before (L3559-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3559-L3562)

```diff
-       return {
-         min: String(VV.minTextLength),
-         max: String(VV.maxFiles),
-         size: String(Math.floor(VV.maxFileBytes / vf))
+       var oU = UU.pTU;
+       UU.wm && oU && oU.metadata.ZnU(oU.isEnabled() && mU(UU.Lh))
+     }
+     Co.prototype.o5 = function(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       if (UU.metadata || (UU.metadata = new this.Lh.bT.nC), UU.metadata[ao]) this.fyU(UU, !0);
+       else {
+         UU.metadata[ao] = !0;
+         var yU = oU || UU.w6 || UU.VnU ? null : this.wm?.SyU;
+         yU ? (UU.metadata[po] = !0, yU.add(UU)) : (Uo.e.R7(UU) || this.SZU.vVU(UU, !1, UU.position.LVU()), Uo.e.vVU(this, UU)), UU.metadata[ro] = UU.fW.add((() => {
+           ! function(UU, oU) {
+             oU.metadata[po] ? (UU.wm?.SyU?.remove(oU), oU.metadata[po] = !1) : Uo.e.R7(oU) || UU.SZU.B3(oU);
+             oU.metadata[ao] = !1
+           }(this, UU), UU.metadata[ro] = null
+         }))
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3576-L3577` → after: `L3284-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3284-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3284-L3285) · [Before (L3576-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3576-L3577)

```diff
-     function of(VV, XV) {
-       return "attachmentTypeNotAllowed" !== VV || Df(XV) ? Qf[VV] : "feedback:fileTypeImages"
+     function Oo(UU) {
+       return !!(UU.parent || UU.cRU || UU.infiniteDistance || "__root__" === UU.name)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3590-L3596` → after: `L3289-L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3289-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3289-L3296) · [Before (L3590-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3590-L3596)

```diff
-       var XV;
-       const PV = null === (XV = /\.([a-z0-9]+)$/i.exec(VV.name)) || void 0 === XV ? void 0 : XV[1].toLowerCase(),
-         tV = "" === VV.type && void 0 !== PV ? qf[PV] : void 0;
-       return void 0 === tV ? VV : new File([VV], VV.name, {
-         type: tV,
-         lastModified: VV.lastModified
-       })
+       (0, yo.m)(UU), UU.iZU.uZU(UU);
+       var oU = UU.Lh.camera.moU(),
+         yU = UU.Lh.RP,
+         qU = Math.floor(oU[0] + yU[0]),
+         RU = Math.floor(oU[1] + yU[1]),
+         DU = Math.floor(oU[2] + yU[2]),
+         VU = UU.Lh.JF(qU, RU, DU);
+       Go(UU, VU)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3600` → after: `L3300-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3300-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3300-L3409) · [Before (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3600)

```diff
-       return VV.contentTypes.some((VV => VV === XV))
+       var yU = UU.Lh.MJ.cameraTint;
+       yU && Array.isArray(yU) && yU.length >= 4 ? UU.aTU = !0 : UU.aTU && (UU.aTU = !1, UU.yVU = -1);
+       const qU = oU !== UU.yVU;
+       if (!UU.aTU && qU && 0 !== oU) {
+         const qU = UU.Lh.KT.CyU(oU, 0);
+         if (qU) {
+           const oU = UU.Lh.KT.Am(qU),
+             RU = oU.color,
+             DU = oU.alpha;
+           RU && DU && DU < 1 && (yU = [RU[0], RU[1], RU[2], DU])
+         }
+       }
+       UU.yVU = oU, (qU || UU.aTU) && (yU ? (! function(UU, oU) {
+         const {
+           emissiveColor: yU,
+           alpha: qU
+ ... (94 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3604-L3686` → after: `L3413-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3413-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3413-L3523) · [Before (L3604-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3604-L3686)

```diff
-       let {
-         files: XV,
-         onChange: PV,
-         limits: pV,
-         disabled: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, gV.F)(), jV = (0, tV.useRef)(null), [cV, kV] = (0, tV.useState)(null), LV = Bf(pV);
-       return (0, bV.jsxs)("div", {
-         className: "PlayerFeedbackAttachments",
-         children: [(0, bV.jsxs)("div", {
-           className: "PlayerFeedbackAttachRow",
-           children: [(0, bV.jsxs)("div", {
-             className: "PlayerFeedbackHint",
-             children: [Df(pV) && IV("feedback:attachHintClips", LV), !Df(pV) && IV("feedback:attachHintImages", LV)]
- ... (67 more removed lines; see GitHub link above)
+       const oU = UU[0],
+         yU = UU[1],
+         qU = UU[2],
+         RU = Math.atan2(oU, qU),
+         DU = Math.sqrt(oU * oU + qU * qU);
+       return {
+         PT: RU,
+         rDU: Math.atan2(-yU, DU)
+       }
+     }
+     yU.d(oU, {
+       c: () => qU,
+       e: () => RU
+     })
+   },
+   41339: (UU, oU, yU) => {
+ ... (95 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3689-L3690` → after: `L3526-L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3526-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3526-L3527) · [Before (L3689-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3689-L3690)

```diff
-     function Rf(VV, XV) {
-       return VV.attachmentsRefused && XV > 0 ? "feedback:sentWithoutAttachments" : VV.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
+     function PU(UU, oU, yU, qU) {
+       return UU.find((UU => UU.i === oU && UU.j === yU && UU.k === qU))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3693-L3741` → after: `L3530-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3530-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3530-L3645) · [Before (L3693-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3693-L3741)

```diff
-     function Mf(VV) {
-       let {
-         close: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), {
-         gameState: pV
-       } = (0, rV.k)(["gameState"]), fV = kf(), [IV] = (0, tV.useState)(Ff), {
-         opened: SV
-       } = IV, [jV, ZV] = (0, tV.useState)(SV.kind), [cV, kV] = (0, tV.useState)(SV.categories), [LV, TV] = (0, tV.useState)(SV.severity), [wV, nV] = (0, tV.useState)(SV.text), [eV, sV] = (0, tV.useState)(SV.game), [YV, CV] = (0, tV.useState)([]), [lV, EV] = (0, tV.useState)(!1),  … [truncated]
-       aV.current = {
-         kind: jV,
-         categories: cV,
-         severity: LV,
-         text: wV,
- ... (33 more removed lines; see GitHub link above)
+     function pU(UU, oU, yU) {
+       for (var qU = 0; qU < UU.length; qU++) yU(oU.i + UU[qU][0], oU.j + UU[qU][1], oU.k + UU[qU][2])
+     }
+ 
+     function mU(UU, oU, yU, qU, RU) {
+       for (var DU = 0; DU < 3; DU++) {
+         var VU = 1 === DU ? 1 : 0,
+           kU = yU[VU] - qU[VU] * RU;
+         UU.min[DU] = Math.ceil((oU[DU] - kU) / RU), UU.max[DU] = Math.floor((oU[DU] + kU) / RU)
+       }
+     }
+ 
+     function CU(UU, oU, yU, qU) {
+       return oU >= UU.min[0] && oU <= UU.max[0] && yU >= UU.min[1] && yU <= UU.max[1] && qU >= UU.min[2] && qU <= UU.max[2]
+     }
+ 
+ ... (100 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3743` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3647) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3743)

```diff
-             pV = await nf(PV)
+             hU = new VU.d(UU.Lh, oU, kU, MU, ZU, pU, yU, qU, RU, DU)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3745-L3760` → after: `L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3649) · [Before (L3745-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3745-L3760)

```diff
-             console.warn("The feedback form's report threw", gV), pV = {
-               ok: !1,
-               reason: "failed"
-             }
-           }
-           if (!0 === pV.ok) return lf++, Of(Uf, tV) && rf(), eP.i.showMessage({
-             translationKey: Rf(pV, YV.length)
-           }), void XV();
-           if (!WV.current) {
-             const VV = "disabled" === pV.reason ? "feedback:disabled" : function(VV) {
-               const XV = Ef();
-               return Of(Uf, VV) && (null === XV || null === Cf || XV === Cf)
-             }(tV) ? "feedback:failedKept" : "feedback:failed";
-             return void eP.i.showMessage({
-               translationKey: VV
-             })
+             throw TU.release(yU), mU
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3762-L3771` → after: `L3651-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3651-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3651-L3661) · [Before (L3762-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3762-L3771)

```diff
-           const SV = function(VV, XV) {
-             switch (VV.reason) {
-               case "rateLimited":
-                 return "feedback:rateLimited";
-               case "disabled":
-                 return "feedback:disabled";
-               case "refused":
-                 return of(VV.refusal, XV);
-               default:
-                 return "feedback:failed"
+           UU.zm.zN(kU, MU, ZU, hU), TU.lH(kU, MU, ZU, yU), UU.Lh.bT.QTU(hU), UU.emit("chunkAdded", hU)
+         }(function(UU, oU, yU, qU) {
+           var RU = oU + "|" + qU,
+             DU = UU.YhU.get(RU);
+           (void 0 === DU || yU > DU) && UU.YhU.set(RU, yU)
+         })(UU, kU, MU, ZU), hU.Hp && function(UU, oU) {
+           for (var [yU, qU, RU] of gU) {
+             var DU = UU.zm.gm(oU.i + yU, oU.j + qU, oU.k + RU);
+             if (DU && !DU.Hp) {
+               var VU = yU + qU + RU < 0 ? oU : DU;
+               VU.xm = !0, VU.Im = !0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3773-L3898` → after: `L3663-L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3663-L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3663-L3694) · [Before (L3773-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3773-L3898)

```diff
-           }(pV, fV);
-           dV.current = !1, EV(!1), KV(SV)
-         }, qV = iV ? Op.map((VV => ({
-           value: VV,
-           label: PV(df[VV])
-         }))) : Fp.map((VV => ({
-           value: VV,
-           label: PV(af[VV])
-         })));
-       return (0, bV.jsxs)(ef.i, {
-         className: "PlayerFeedbackForm",
-         title: "feedback:title",
-         confirm: {
-           text: "feedback:send",
-           onClick: () => {
-             hV()
- ... (110 more removed lines; see GitHub link above)
+           }
+         }(UU, hU);
+         vU(UU, hU), WU(UU, kU, MU, ZU, hU), UU.lhU.size > 0 && UU.lhU.delete(kU + "|" + MU + "|" + ZU) && hU.YH(hU.Hp);
+         return Uo("HT"), !0
+       }(this, UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VU.g, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
+     }, FU.prototype.pC = function(UU, oU, yU) {
+       var [qU, RU, DU, VU] = eU(UU);
+       if (VU !== this.Lh.vqU) return !1;
+       var kU = this.zm.gm(qU, RU, DU);
+       return !!kU && (this.Lh.iG.PC(kU, oU, yU), !0)
+     }, FU.prototype.JI = function() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2,
+         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       var yU = Array.isArray(UU) ? UU : [UU, UU],
+         qU = Array.isArray(oU) ? oU : [oU, oU];
+       qU[0] < yU[0] + 1 && (qU[0] = yU[0] + 1), qU[1] < yU[1] + 1 && (qU[1] = yU[1] + 1), this.uL = yU, this.aZU = qU, this.nhU = cU(yU[0], yU[1]), this.ThU = cU(qU[0], qU[1]), wU(this.dTU, yU, this.nhU), XU(this, this.dTU, 0, 0, 0, !0), this.shU.qhU(yU, 1, cU), XU(this, this.shU … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3901-L3911` → after: `L3726-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3726-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3726-L3728) · [Before (L3901-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3901-L3911)

```diff
-     function Af() {
-       const [VV, XV] = (0, tV.useState)(Zf);
-       return (0, tV.useEffect)((() => {
-         const VV = () => {
-           XV(Zf())
-         };
-         return VV(), PV = VV, Sf.add(PV), () => {
-           Sf.delete(PV)
-         };
-         var PV
-       }), []), VV
+     function sU(UU, oU, yU, qU) {
+       let [RU, DU, VU, kU, MU, ZU] = qU;
+       return UU >= RU && oU >= DU && yU >= VU && UU <= kU && oU <= MU && yU <= ZU
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3914-L3930` → after: `L3731-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3731-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3731-L3738) · [Before (L3914-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3914-L3930)

```diff
-     function yf() {
-       ! function() {
-         try {
-           lp = Cp()
-         } catch (VV) {
-           lp = null, console.warn("The player report's viewport wasn't read", VV)
-         }
-       }(), YX.NotificationProvider.showCustomPopup({
-         body: VV => (0, bV.jsx)(Mf, {
-           close: VV
-         }),
-         middleScreenPopupClassName: "PlayerFeedbackPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         aboveTouchKeyboard: !0,
-         unlockPointerKey: "playerFeedbackForm"
- ... (1 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       if (!RU && 0 === kU.length) return !1;
+       if (DU.has(qU)) return !1;
+       for (const MU of VU)
+         if (sU(UU, oU, yU, MU)) return !1;
+       for (const MU of kU)
+         if (sU(UU, oU, yU, MU)) return !0;
+       return RU || !1
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3937-L3938` → after: `L3741-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3741-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3741-L3749) · [Before (L3937-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3937-L3938)

```diff
-     function mf(VV) {
-       return VV ? "general" : "account"
+     function aU(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU) {
+       const TU = `${UU}|${oU}|${yU}`;
+       if (RU.has(TU)) return nU;
+       if (DU.has(TU)) return !nU;
+       for (const hU of MU)
+         if (sU(UU, oU, yU, hU)) return nU;
+       for (const hU of ZU)
+         if (sU(UU, oU, yU, hU)) return !nU;
+       return VU.has(qU) ? nU : (kU.has(qU), !nU)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3940-L3982` → after: `L3751-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3751-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3751-L3789) · [Before (L3940-L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3940-L3982)

```diff
-     const VI = new Map,
-       XI = (0, tV.memo)((function(VV) {
-         let {
-           show: XV,
-           setBeforeResumeCallback: PV
-         } = VV;
-         (0, YV.b)();
-         const {
-           gameState: pV,
-           openSettingsCategory: fV
-         } = (0, rV.k)(["gameState", "openSettingsCategory"]), {
-           userContext: IV
-         } = (0, eV.d)(), {
-           t: jV
-         } = (0, gV.F)(), cV = (0, nV.c)(), kV = function() {
-           if (Af()) return {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function OU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.Lh.entities.SF(UU.Lh.zW);
+       var [yU, qU, RU] = oU;
+       return UU.FVU(Math.floor(yU), Math.floor(qU), Math.floor(RU))
+     }
+     FU.prototype.RRU = function(UU, oU, yU) {
+       return this.Lh.MJ.canChange ? aU(UU, oU, yU, this.bUU(UU, oU, yU), this.gDU, this.zDU, this.LDU, this.vDU, this.IDU, this.tDU, !1) : aU(UU, oU, yU, this.bUU(UU, oU, yU), this.zDU, this.gDU, this.vDU, this.LDU, this.tDU, this.IDU, !0)
+     }, FU.prototype.NT = function() {
+       var UU = performance.now(),
+         oU = this.Lh.entities.SF(this.Lh.zW),
+         [yU, qU, RU] = OU(this, oU),
+         DU = this.PhU;
+       if ((yU !== DU[0] || qU !== DU[1] || RU !== DU[2]) && (this.emit("playerEnteredChunk", yU, qU, RU), this.PhU = [yU, qU, RU], this.phU = 0, this.vhU()), this.ehU.size > 0 && function(UU, oU) {
+           var yU = !1;
+           UU.ehU.forEach(((qU, RU) => {
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L3984-L4036` → after: `L3791-L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3791-L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3791-L3865) · [Before (L3984-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L3984-L4036)

```diff
-         }));
-         (0, ZP.f)("toggleFullCoordinateOverlay", (() => {
-           const VV = RP("showCoordinates") && RP("showChunkCoordinates") && RP("showFPS");
-           MP("showCoordinates", !VV), MP("showChunkCoordinates", !VV), MP("showFPS", !VV), cV()
-         })), (0, ZP.f)("updatedChunkLoadDist", (() => {
-           cV()
-         })), (0, tV.useEffect)((() => {
-           if (WV(null), null === rV.b.get("openSettingsCategory")) {
-             const VV = (0, Sp.i)() ? VI.get(TV) : void 0;
-             FV(VV && QV.includes(VV) ? VV : mf(TV))
-           }
-         }), [XV]), (0, tV.useEffect)((() => {
-           if (XV && DV.current) return function(VV) {
-             if (Zp) return () => {};
-             let XV = null,
-               PV = null;
- ... (37 more removed lines; see GitHub link above)
+           UU.ChU = UU.ChU % MU.length, nU && XU(UU, DU, oU, yU, qU)
+         }(this, yU, qU, RU), fU("remQueue"), function(UU, oU, yU, qU) {
+           var RU = UU.UDU;
+           if (RU.count() >= JU) return;
+           for (var DU = UU.shU, VU = DU.eC, kU = 0; kU < VU.length && RU.count() < JU; kU++) {
+             var MU = VU[kU];
+             MU.eZU = GU(UU, DU.jTU.pT, MU.eZU, MU.i, MU.j, MU.k, DU.uTU)
+           }
+           RU.count() < JU && (UU.phU = GU(UU, UU.dTU.pT, UU.phU, oU, yU, qU, null));
+           DU.VhU(RU, EU, oU, yU, qU)
+         }(this, yU, qU, RU), fU("addQueue")), this.Lh.iG.Sm(), this.khU > 0) this.khU--;
+       else {
+         var VU = performance.now();
+         ! function(UU) {
+           var oU = 10,
+             yU = UU.yDU.count() + UU.qDU.count() + UU.RDU.count();
+ ... (59 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4038-L4145` → after: `L3867-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3867-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3867-L3874) · [Before (L4038-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4038-L4145)

```diff
-         function hV() {
-           rV.b.set({
-             openEverythingMenuName: null
-           })
-         }
-         return (0, tV.useEffect)((() => {
-           PV((() => oV))
-         }), [oV, PV]), (0, bV.jsxs)("div", {
-           className: "SettingsMenu Menu",
-           style: XV ? {} : {
-             display: "none"
-           },
-           children: [(0, bV.jsx)(wV, {
-             columnRef: DV,
-             shown: XV,
-             items: QV.map((VV => {
- ... (92 more removed lines; see GitHub link above)
+     function AU(UU, oU, yU, qU) {
+       var RU = UU.wC.iN(oU, yU, qU);
+       if (RU) {
+         var [DU, VU, kU] = RU;
+         DU === oU && VU === yU && kU === qU || (UU.UDU.remove(DU, VU, kU), UU.oDU.remove(DU, VU, kU), UU.um.remove(DU, VU, kU), LU(UU, DU, VU, kU))
+       }
+     }
+     var HU = 50;
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4148-L4191` → after: `L3877-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3877-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3877-L3895) · [Before (L4148-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4148-L4191)

```diff
-       var XV, PV, pV;
-       let {
-         show: fV
-       } = VV;
-       const {
-         userContext: IV
-       } = (0, eV.d)(), SV = (0, mV.usePurchasesAllowed)(), gV = (0, tV.useRef)(null);
-       var jV, ZV;
-       IV !== zV.NULL_USER_CONTEXT && (null === (XV = gV.current) || void 0 === XV ? void 0 : XV.whamm) !== IV.whamm && (gV.current = {
-         whamm: IV.whamm,
-         mountKey: (null !== (jV = null === (ZV = gV.current) || void 0 === ZV ? void 0 : ZV.mountKey) && void 0 !== jV ? jV : -1) + 1
-       });
-       const [cV, kV] = (0, tV.useState)("characters");
-       if ((0, ZP.f)(SI, kV), !fV) return null;
-       const LV = null !== (0, tI.j)(Date.now()),
-         TV = IV.getOwnedCosmeticPacks(),
- ... (28 more removed lines; see GitHub link above)
+       var oU = UU.UDU;
+       if (oU.JT()) return !0;
+       var yU = UU.oDU.count(),
+         qU = UU.yDU.count();
+       if (yU >= UU.vRU) return !0;
+       if (qU >= UU.tRU) return !0;
+       var [RU, DU, VU] = oU.pop();
+       return function(UU, oU, yU, qU) {
+         var RU = UU.aT,
+           DU = UU.Cm.LhU(),
+           VU = UU.Lh.vqU,
+           kU = [oU, yU, qU, VU].join("|"),
+           MU = oU * RU,
+           ZU = yU * RU,
+           nU = qU * RU,
+           TU = UU.oDU.iN(oU, yU, qU);
+ ... (3 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4194-L4201` → after: `L3898-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3898-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3898-L3902) · [Before (L4194-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4194-L4201)

```diff
-     function jI() {
-       const {
-         t: VV
-       } = (0, gV.F)();
-       return (0, bV.jsx)("div", {
-         className: "CharacterCustomisationNoWebGl SmallTextBold",
-         children: VV((0, fI.f)((0, fI.d)()))
-       })
+     function xU(UU) {
+       var oU = UU.um;
+       if (oU.JT() && (oU = UU.dm), oU.JT()) return !0;
+       var [yU, qU, RU] = oU.pop();
+       return LU(UU, yU, qU, RU), oU.JT()
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4216-L4267` → after: `L3905-L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3905-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3905-L3918) · [Before (L4216-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4216-L4267)

```diff
-     function CI(VV) {
-       let {
-         item: XV,
-         size: PV
-       } = VV;
-       const {
-         image: tV,
-         schematicId: pV,
-         imageColour: fV
-       } = XV;
-       if (pV) return (0, bV.jsx)("div", {
-         className: "ShopSchematic",
-         style: PV && {
-           width: `${PV.width}rem`,
-           height: `${PV.height}rem`
-         },
- ... (36 more removed lines; see GitHub link above)
+     function NU(UU, oU) {
+       var yU = UU.RDU.pT,
+         qU = yU.length > 0 ? yU[yU.length - 1] : null,
+         RU = qU ? UU.zm.gm(qU[0], qU[1], qU[2]) : null;
+       if (UU.Lh.iG.Qm(!(RU && RU.Pm))) return !0;
+       var DU = UU.RDU;
+       if (DU.JT() && (DU = UU.qDU), DU.JT() && !oU && (DU = UU.yDU), DU.JT()) return !0;
+       var [VU, kU, MU] = DU.pop();
+       if (!UU.dm.includes(VU, kU, MU)) {
+         var ZU = UU.zm.gm(VU, kU, MU);
+         ZU && function(UU, oU) {
+           zU(UU, oU.i, oU.j, oU.k), oU.Ix(), Uo("mesh")
+         }(UU, ZU)
+       }
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4270-L4290` → after: `L3921-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3921-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3921-L3922) · [Before (L4270-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4270-L4290)

```diff
-     function lI(VV) {
-       let {
-         image: XV,
-         width: PV
-       } = VV;
-       const {
-         gameNameWithVariation: tV
-       } = (0, PP.h)("connectedGame"), pV = XV.endsWith(".jpg");
-       return (0, bV.jsx)("img", {
-         className: IV()({
-           ShopPixelImage: !pV
-         }),
-         style: void 0 === PV ? void 0 : {
-           width: `${pV?1.6*PV:PV}rem`,
-           height: "auto",
-           fontSize: "1.25rem"
- ... (5 more removed lines; see GitHub link above)
+     function zU(UU, oU, yU, qU) {
+       UU.yDU.remove(oU, yU, qU), UU.qDU.remove(oU, yU, qU), UU.RDU.remove(oU, yU, qU)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4295-L4303` → after: `L3925-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3925-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3925-L3936) · [Before (L4295-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4295-L4303)

```diff
-     function FI(VV) {
-       return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
-         ...VV,
-         style: {
-           ...VV.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : VV)) : VV
+     function vU(UU, oU, yU) {
+       if (!oU.xm && !oU.UH) return !1;
+       if (UU.RDU.includes(oU.i, oU.j, oU.k)) return !1;
+       if (yU) return UU.yDU.remove(oU.i, oU.j, oU.k), UU.qDU.remove(oU.i, oU.j, oU.k), UU.RDU.add(oU.i, oU.j, oU.k), !0;
+       if (UU.yDU.includes(oU.i, oU.j, oU.k)) return !1;
+       if (UU.qDU.includes(oU.i, oU.j, oU.k)) return !1;
+       var qU = 26 === oU.DH ? UU.qDU : UU.yDU;
+       if (qU.add(oU.i, oU.j, oU.k), UU.mhU++, UU.mhU > 20) {
+         var [RU, DU, VU] = OU(UU);
+         UU.shU.VhU(qU, EU, RU, DU, VU), UU.mhU = 0
+       }
+       return !0
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4306-L4330` → after: `L3939-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3939-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3939-L3940) · [Before (L4306-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4306-L4330)

```diff
-     function KI(VV) {
-       var XV, PV;
-       let {
-         title: tV,
-         buttonText: pV,
-         onClick: fV
-       } = VV;
-       return (0, bV.jsxs)("div", {
-         className: "ShopHyperOffer",
-         "data-pad-focusable": !0,
-         onClick: fV,
-         children: [(0, bV.jsx)(OI.c, {
-           className: "ShopHyperOfferLogo"
-         }), (0, bV.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, bV.jsx)(EI.b, {
- ... (9 more removed lines; see GitHub link above)
+     function tU(UU, oU) {
+       return UU.Cm.release(oU), !1
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4332-L4350` → after: `L3942-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3942-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3942-L3953) · [Before (L4332-L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4332-L4350)

```diff
-     var rI = PV(1422),
-       WI = PV(1975),
-       dI = PV(10597),
-       aI = PV(3738),
-       iI = PV(3743),
-       zI = PV(36448);
-     const uI = [{
-       threshold: 1e12,
-       suffix: "T"
-     }, {
-       threshold: 1e9,
-       suffix: "B"
-     }, {
-       threshold: 1e6,
-       suffix: "M"
-     }, {
- ... (3 more removed lines; see GitHub link above)
+     FU.prototype.QDU = function() {
+       for (this.um.Av(this.wC), this.dm.empty(), this.UDU.empty(), this.yDU.empty(), this.qDU.empty(), this.RDU.empty(), this.YhU.clear(), this.ehU.clear(), this.lhU.clear(), this.Em = !1; !xU(this););
+       this.phU = 0
+     };
+     var gU = [
+       [-1, 0, 0],
+       [0, -1, 0],
+       [0, 0, -1],
+       [1, 0, 0],
+       [0, 1, 0],
+       [0, 0, 1]
+     ];
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4352-L4361` → after: `L3955-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3955-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3955-L3971) · [Before (L4352-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4352-L4361)

```diff
-     function vI(VV) {
-       for (const {
-           threshold: XV,
-           suffix: PV
-         }
-         of uI)
-         if (VV >= XV) {
-           const tV = VV / XV;
-           return tV >= 100 ? `${Math.floor(tV)}${PV}` : tV >= 10 ? `${tV.toFixed(1).replace(/\.0$/,"")}${PV}` : `${tV.toFixed(2).replace(/\.?0+$/,"")}${PV}`
-         } return String(VV)
+     function LU(UU, oU, yU, qU) {
+       var RU = UU.zm.gm(oU, yU, qU);
+       if (RU) {
+         var DU = RU.MP;
+         UU.emit("chunkBeingRemoved", RU.ip, RU.MP, RU.fY), UU.Lh.bT.ATU(RU), RU.dispose(), UU.Cm.release(DU), Uo("dispose"), WU(UU, oU, yU, qU, null)
+       }
+       UU.zm.vN(oU, yU, qU), UU.wC.remove(oU, yU, qU), UU.lhU.size > 0 && UU.lhU.delete(oU + "|" + yU + "|" + qU), UU.dm.remove(oU, yU, qU), zU(UU, oU, yU, qU),
+         function(UU, oU, yU, qU) {
+           var RU = oU + "|" + qU,
+             DU = UU.YhU.get(RU);
+           if (void 0 === DU) return;
+           if (yU < DU) return;
+           var VU = null;
+           UU.wC.pT.forEach((function(UU) {
+             UU[0] === oU && UU[2] === qU && UU[1] !== yU && (null === VU || UU[1] > VU) && (VU = UU[1])
+           })), null !== VU ? UU.YhU.set(RU, VU) : UU.YhU.delete(RU)
+ ... (1 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4385-L4400` → after: `L3974-L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3974-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3974-L3975) · [Before (L4385-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4385-L4400)

```diff
-     function QI(VV) {
-       let {
-         amount: XV,
-         exact: PV = !1,
-         className: tV
-       } = VV;
-       return (0, bV.jsxs)("span", {
-         className: IV()("SmpGold", tV),
-         children: [(0, bV.jsx)("span", {
-           className: "SmpCoin",
-           children: (0, bV.jsx)(YI.e, {
-             itemName: "Gold Coin",
-             amount: 0
-           })
-         }), PV ? XV.toLocaleString("en-US") : vI(XV)]
-       })
+     function IU(UU, oU, yU) {
+       return [this.ahU(UU), this.ahU(oU), this.ahU(yU)]
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4403-L4424` → after: `L3978-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3978-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3978-L3979) · [Before (L4403-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4403-L4424)

```diff
-     function oI(VV) {
-       let {
-         count: XV = 5,
-         grid: PV = !1
-       } = VV;
-       return (0, bV.jsx)("div", {
-         className: PV ? "SmpCardGrid" : "SmpList",
-         "aria-hidden": "true",
-         children: Array.from({
-           length: XV
-         }, ((VV, XV) => (0, bV.jsxs)("div", {
-           className: IV()(PV ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
-           children: [(0, bV.jsx)("div", {
-             className: IV()("SmpSlot", PV ? "SmpSlot-big" : "SmpSlot-normal")
-           }), (0, bV.jsxs)("div", {
-             className: "SmpRowText",
- ... (6 more removed lines; see GitHub link above)
+     function BU(UU, oU, yU) {
+       return [this.OhU(UU), this.OhU(oU), this.OhU(yU)]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4428-L4439` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3983) · [Before (L4428-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4428-L4439)

```diff
-       let {
-         title: XV,
-         children: PV
-       } = VV;
-       return (0, bV.jsxs)("div", {
-         className: "SmpEmpty",
-         children: [(0, bV.jsx)("b", {
-           children: XV
-         }), PV && (0, bV.jsx)("small", {
-           children: PV
-         })]
-       })
+       return 0 | Math.floor(UU / this.aT)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4443-L4453` → after: `L3987-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3987-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3987-L3989) · [Before (L4443-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4443-L4453)

```diff
-       let {
-         entry: XV
-       } = VV;
-       return (0, bV.jsx)(hI, {
-         title: (0, bV.jsx)(EI.b, {
-           text: XV.item.customTitle
-         }),
-         children: (0, bV.jsx)(EI.b, {
-           text: XV.item.description
-         })
-       })
+       var oU = this.aT,
+         yU = UU % oU | 0;
+       return yU < 0 && (yU += oU), yU
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4457-L4468` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3993) · [Before (L4457-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4457-L4468)

```diff
-       return (0, bV.jsx)(sf.d, {
-         ...VV,
-         className: IV()("SmpChoice", VV.className),
-         reselectable: !0
-       })
-     }
- 
-     function JI() {
-       return (0, bV.jsx)("span", {
-         className: "SmpLoader",
-         children: (0, bV.jsx)(FV.d, {})
-       })
+       return UU >> this.JhU
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4472-L4548` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L3997) · [Before (L4472-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4472-L4548)

```diff
-       let {
-         value: XV,
-         onChange: PV,
-         min: pV = 1,
-         max: fV,
-         step: IV = 1,
-         label: SV
-       } = VV;
-       const gV = (0, tV.useRef)(null),
-         jV = (0, tV.useRef)(XV);
-       jV.current = XV;
-       const [ZV, cV] = (0, tV.useState)(null), kV = VV => Math.max(pV, Math.min(fV, Math.floor(VV))), LV = VV => {
-         const XV = jV.current,
-           tV = "function" === typeof IV ? IV(XV, VV) : IV,
-           pV = kV(XV + tV * VV);
-         jV.current = pV, PV(pV)
- ... (61 more removed lines; see GitHub link above)
+       return UU & this.GhU
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4551-L4552` → after: `L4000-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4000-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4000-L4002) · [Before (L4551-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4551-L4552)

```diff
-     function RI(VV) {
-       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, VV))) - 1))
+     function XU(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       void 0 === yU && ([yU, qU, RU] = OU(UU)), oU.lL(((UU, oU, DU) => EU(yU - UU, qU - oU, RU - DU)), DU)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4554-L4559` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4004) · [Before (L4554-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4554-L4559)

```diff
-     var MI = PV(36454),
-       AI = PV(1400);
-     const yI = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
-     AI.C, NV.Zc.length;
-     new Map;
-     var xI = PV(5095);
+     var EU = (UU, oU, yU) => UU * UU + oU * oU + yU * yU;
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4561-L4563` → after: `L4006-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4006-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4006-L4017) · [Before (L4561-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4561-L4563)

```diff
-     function HI(VV, XV) {
-       var PV;
-       return XV && (null === (PV = VV[XV]) || void 0 === PV ? void 0 : PV.smp) || null
+     function WU(UU, oU, yU, qU, RU) {
+       for (var DU = !RU || RU && !RU.Hp, VU = -1; VU <= 1; VU++)
+         for (var kU = -1; kU <= 1; kU++)
+           for (var MU = -1; MU <= 1; MU++)
+             if (0 !== (VU | kU | MU)) {
+               var ZU = UU.zm.gm(oU + VU, yU + kU, qU + MU);
+               if (ZU) {
+                 DU && (ZU.xm = !0, ZU.Im = !0, UU.Lh.iG.Tm(ZU)), RU && !RU.zp.get(VU, kU, MU) && (RU.DH++, RU.zp.set(VU, kU, MU, ZU));
+                 var nU = ZU.zp.get(-VU, -kU, -MU);
+                 RU && !nU && (ZU.DH++, ZU.zp.set(-VU, -kU, -MU, RU), 26 === ZU.DH && vU(UU, ZU)), !RU && nU && (ZU.DH--, ZU.zp.set(-VU, -kU, -MU, null))
+               }
+             }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4567-L4575` → after: `L4021-L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4021-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4021-L4025) · [Before (L4567-L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4567-L4575)

```diff
-       const PV = [];
-       for (const pV of (0, zI.q)(VV)) {
-         var tV;
-         const fV = VV[pV];
-         (null === (tV = fV.smp) || void 0 === tV ? void 0 : tV.kind) === XV && PV.push({
-           key: pV,
-           item: fV,
-           meta: fV.smp
-         })
+       var yU = UU * UU,
+         qU = oU * oU;
+       return UU === oU ? (UU, oU, qU) => UU * UU + oU * oU + qU * qU <= yU : UU > oU ? (UU, qU, RU) => !(Math.abs(qU) > oU) && UU * UU + qU * qU + RU * RU <= yU : (UU, oU, RU) => {
+         var DU = UU * UU + RU * RU;
+         return !(DU > yU) && DU + oU * oU <= qU
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4580` → after: `L4029-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4029-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4029-L4076) · [Before (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4580)

```diff
-     function VS(VV, XV) {
+     function iU(UU, oU, yU, qU) {
+       var RU = 0,
+         DU = 0,
+         VU = 0,
+         kU = 0,
+         MU = [];
+       yU.forEach((oU => {
+         var yU = UU.zm.gm(oU[0], oU[1], oU[2]);
+         yU && (VU++, MU.push(yU.mC), yU.Gp && RU++, yU.Hp && DU++, 26 === yU.DH && kU++)
+       }));
+       var ZU = yU.length.toString().padEnd(8);
+       if (ZU += ("exist: " + VU).padEnd(12), ZU += ("full: " + RU).padEnd(12), ZU += ("empty: " + DU).padEnd(12), ZU += ("surr: " + kU).padEnd(12), qU) {
+         var nU = MU.reduce(((UU, oU) => UU + oU), 0),
+           TU = MU.reduce(((UU, oU) => Math.max(UU, oU)), 0),
+           hU = MU.reduce(((UU, oU) => Math.min(UU, oU)), 0);
+         ZU += "times meshed: avg " + (nU / VU).toFixed(2), ZU += "  max " + TU, ZU += "  min " + hU
+ ... (32 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4582` → after: `L4078-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4078-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4078-L4115) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4582)

```diff
-       return null !== (PV = mI(VV, XV)[0]) && void 0 !== PV ? PV : null
+       const {
+         isTouchScreen: oU,
+         clientEscMenuOptions: yU,
+         scriptedCameraFacing: DU,
+         crosshairShownOverride: mU,
+         crosshairGameView: wU
+       } = (0, kU.q)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), KU = (0, MU.g)("gunshotOrigin"), FU = (0, qU.useRef)(null), eU = (0, qU.useRef)(!1), [lU, rU] = (0, qU.useState)(CU);
+       (0, RU.i)("cameraZoomSet", rU), (0, qU.useEffect)((() => {
+         rU(CU())
+       }), []);
+       const aU = (0, VU.i)("heldItemAim"),
+         JU = aU.gun,
+         GU = (0, PU.d)(),
+         YU = (0, qU.useRef)(GU);
+       YU.current = GU;
+       const [QU, AU] = (0, qU.useState)(!1);
+ ... (22 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4584-L4587` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4117-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4117-L4118) · [Before (L4584-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4584-L4587)

```diff
-     const XS = "50% 0% 50% 0%",
-       PS = [{
-         divisor: 864e5,
-         suffix: "d"
+     const wU = [{
+         current: null
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4589-L4590` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4120) · [Before (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4589-L4590)

```diff
-         divisor: 36e5,
-         suffix: "h"
+         current: null
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4592-L4593` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4122) · [Before (L4592-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4592-L4593)

```diff
-         divisor: 6e4,
-         suffix: "m"
+         current: null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4595-L4597` → after: `L4124-L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4124-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4124-L4133) · [Before (L4595-L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4595-L4597)

```diff
-         divisor: 1e3,
-         suffix: "s"
-       }];
+         current: null
+       }],
+       KU = {
+         current: null
+       },
+       FU = {
+         current: null
+       };
+     let eU = 0,
+       lU = 0;
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4600-L4607` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4136) · [Before (L4600-L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4600-L4607)

```diff
-       const XV = VV - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
-       for (const {
-           divisor: PV,
-           suffix: tV
-         }
-         of PS)
-         if (XV >= PV) return `${Math.floor(XV/PV)}${tV}`;
-       return "<1s"
+       lU = UU, wU[0].current || KU.current || FU.current ? aU(UU) : eU = UU
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4611-L4624` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4140) · [Before (L4611-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4611-L4624)

```diff
-       const XV = VV.map(nI.e),
-         PV = [];
-       return XV.forEach(((VV, tV) => {
-         const pV = function(VV) {
-             const XV = VV.match(/\d+/);
-             return XV ? Number(XV[0]) : 0
-           }(VV),
-           fV = tV === XV.length - 1;
-         (fV || 1 === pV || 10 === pV || 100 === pV) && PV.push({
-           label: VV,
-           quantity: pV,
-           isAll: fV
-         })
-       })), PV
+       return ((0, ZU.h)(UU) - (0, ZU.h)(0)) * window.innerHeight / 100
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4628-L4643` → after: `L4143-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4143-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4143-L4147) · [Before (L4628-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4628-L4643)

```diff
-     function IS(VV, XV) {
-       const PV = XV.trim().toLowerCase();
-       if (!PV) return [];
-       const tV = VV => {
-           if (VV === PV) return 0;
-           if (VV.startsWith(PV)) return 1;
-           const XV = VV.indexOf(PV);
-           return -1 === XV ? -1 : 2 + XV
-         },
-         pV = [];
-       for (const SV of VV) {
-         const VV = [tV(SV.lowerLabel), tV(SV.lowerName)].filter((VV => -1 !== VV));
-         VV.length && pV.push({
-           item: SV,
-           rank: Math.min(...VV)
-         })
+     function aU(UU) {
+       var oU;
+       if (null === (oU = FU.current) || void 0 === oU || oU.call(FU, rU(UU)), wU[0].current) {
+         const oU = `${(0,ZU.h)(UU)}vh`;
+         wU[0].current.style.transform = `translateX(calc(0px - ${oU}))`, wU[1].current.style.transform = `translateX(calc(0px + ${oU}))`, wU[2].current.style.transform = `translateY(calc(0px - ${oU}))`, wU[3].current.style.transform = `translateY(calc(0px + ${oU}))`
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4645-L4655` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4149) · [Before (L4645-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4645-L4655)

```diff
-       if (pV.length > 0) return pV.sort(((VV, XV) => VV.rank - XV.rank)).map((VV => VV.item));
-       const fV = [...PV],
-         IV = VV => {
-           let XV = 0;
-           for (const PV of fV) {
-             if (XV = VV.indexOf(PV, XV), -1 === XV) return !1;
-             XV++
-           }
-           return !0
-         };
-       return VV.filter((VV => IV(VV.lowerLabel) || IV(VV.lowerName)))
+       KU.current && (KU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4658-L4660` → after: `L4152-L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4152-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4152-L4230) · [Before (L4658-L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4658-L4660)

```diff
-     function SS(VV, XV) {
-       var PV;
-       return null !== (PV = null === VV || void 0 === VV ? void 0 : VV[XV]) && void 0 !== PV ? PV : XV
+     function OU(UU) {
+       let {
+         custom: oU,
+         touch: yU
+       } = UU;
+       const DU = (0, RU.l)("aimingOverlay", "none"),
+         VU = "1.2vh",
+         kU = "0.3vh";
+       (0, qU.useEffect)((() => {
+         eU && aU(eU)
+       }), []);
+       const MU = (0, qU.useRef)(null !== oU);
+       return (0, qU.useLayoutEffect)((() => {
+         var UU;
+         oU ? null === (UU = FU.current) || void 0 === UU || UU.call(FU, rU(lU)) : MU.current && aU(lU);
+         MU.current = null !== oU
+ ... (63 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4664-L4674` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4245) · [Before (L4664-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4664-L4674)

```diff
-       const PV = VV.userInput;
-       return void 0 !== XV && "dropdown" === (null === PV || void 0 === PV ? void 0 : PV.type) && PV.dropdownOptions.map(nI.e).includes(XV) ? XV : function(VV) {
-         const XV = VV.userInput;
-         if ("dropdown" !== (null === XV || void 0 === XV ? void 0 : XV.type) || 0 === XV.dropdownOptions.length) return null;
-         const PV = XV.dropdownOptions.map(nI.e);
-         return XV.initialValue && PV.includes(XV.initialValue) ? XV.initialValue : PV[PV.length - 1]
-       }(VV)
-     }
- 
-     function jS(VV) {
-       return void 0 === VV ? "" : JSON.stringify(VV)
+       return Math.max(1, Math.round(UU * oU))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4678-L4770` → after: `L4248-L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4248-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4248-L4297) · [Before (L4678-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4678-L4770)

```diff
-     function cS() {
-       return (0, tV.useContext)(ZS)
-     }
-     var bS = PV(4137);
-     const kS = (0, tV.memo)((function(VV) {
-         let {
-           name: XV,
-           label: PV,
-           onPick: tV
-         } = VV;
-         return (0, bV.jsxs)("button", {
-           type: "button",
-           className: "SmpCatalogueTile",
-           title: PV,
-           onClick: () => {
-             tV(XV)
- ... (77 more removed lines; see GitHub link above)
+     function MU(UU, oU) {
+       const yU = oU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+         qU = function(UU, oU) {
+           if (UU.lines) return kU(UU.lineThickness, oU) % 2;
+           if (UU.dot) return kU(UU.dotSize, oU) % 2;
+           return ZU(UU, oU) % 2
+         }(UU, oU),
+         RU = nU(UU.lineThickness * yU, qU),
+         DU = kU(UU.lineLength, yU),
+         VU = Math.round(UU.gap * yU),
+         MU = UU.outline > 0 ? kU(UU.outline, yU) : 0,
+         hU = [];
+       if (UU.lines && (hU.push({
+           x: RU + VU,
+           y: 0,
+           w: DU,
+ ... (34 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4772` → after: `L4299-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4299-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4299-L4324) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4772)

```diff
-       }));
+       }
+       const PU = hU.map((UU => ({
+         ...UU,
+         x: UU.x - MU,
+         y: UU.y - MU,
+         w: UU.w + 2 * MU,
+         h: UU.h + 2 * MU
+       })));
+       let pU = null,
+         mU = null;
+       if (UU.circle) {
+         const oU = kU(UU.circleThickness, yU),
+           DU = function(UU, oU) {
+             return UU + (UU % 2 === oU ? 0 : 1)
+           }(ZU(UU, yU), qU),
+           VU = (RU - DU) / 2;
+ ... (10 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4775-L4838` → after: `L4327-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4327-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4327-L4335) · [Before (L4775-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4775-L4838)

```diff
-       const {
-         searched: PV,
-         shown: pV,
-         searchFor: fV,
-         loading: IV
-       } = function(VV, XV) {
-         var PV;
-         const pV = cS(),
-           [fV, IV] = (0, tV.useState)(void 0),
-           SV = (0, tV.useRef)(void 0),
-           gV = (0, tV.useRef)(0),
-           jV = (0, tV.useRef)(void 0),
-           ZV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.meta.item) && void 0 !== PV ? PV : null,
-           cV = !!VV && pV.isPending(VV.key);
-         (0, tV.useEffect)((() => {
-           if (!VV || cV || !XV || void 0 === fV || fV === ZV) return;
- ... (48 more removed lines; see GitHub link above)
+       return Math.round(UU.circleRadius * oU * 2 + kU(UU.circleThickness, oU))
+     }
+ 
+     function nU(UU, oU) {
+       return Math.max(2 - oU, 2 * Math.round((UU - oU) / 2) + oU)
+     }
+ 
+     function TU(UU, oU, yU) {
+       const qU = 2 * yU >= oU - 1;
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4840-L4851` → after: `L4337-L4341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4337-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4337-L4341) · [Before (L4840-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4840-L4851)

```diff
-         searched: PV,
-         shown: pV,
-         searchFor: fV,
-         loading: IV,
-         catalogue: SV,
-         names: null === VV || void 0 === VV ? void 0 : VV.meta.names,
-         query: gV,
-         setQuery: jV,
-         searchBoxKey: ZV,
-         pickItem: LV,
-         setView: kV,
-         browsing: TV
+         x: UU,
+         y: UU,
+         size: oU,
+         border: Math.min(yU, Math.floor(oU / 2)),
+         filled: qU
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4855-L4883` → after: `L4347-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4347-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4347-L4348) · [Before (L4855-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4855-L4883)

```diff
-     function wS(VV) {
-       let {
-         browser: XV,
-         children: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)(), pV = cS();
-       return (0, bV.jsxs)("div", {
-         className: "SmpTopBar",
-         children: [(0, bV.jsx)("div", {
-           className: "SmpSearch",
-           children: (0, bV.jsx)(OV.c, {
-             className: "SmpSearchInput",
-             placeholderText: tV("smpShop:searchPlaceholder"),
-             defaultValue: XV.query,
- ... (13 more removed lines; see GitHub link above)
+     function pU(UU, oU) {
+       return UU && oU ? `scale(${PU})` : "scale(1)"
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4887-L4908` → after: `L4352-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4352-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4352-L4355) · [Before (L4887-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4887-L4908)

```diff
-       let {
-         browser: XV,
-         recentLabel: PV,
-         children: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, gV.F)();
-       return (0, bV.jsxs)("div", {
-         className: "SmpViewBar",
-         children: [(0, bV.jsx)(GI, {
-           options: [{
-             value: "recent",
-             label: PV
-           }, {
-             value: "browse",
- ... (6 more removed lines; see GitHub link above)
+       return "classic" === UU.settings.style ? (0, hU.jsx)(KU, {
+         ...UU
+       }) : (0, hU.jsx)(OU, {
+         ...UU
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4912-L4940` → after: `L4360-L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4360-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4360-L4371) · [Before (L4912-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4912-L4940)

```diff
-     function eS(VV) {
-       let {
-         item: XV,
-         names: PV,
-         summary: tV,
-         onBack: pV,
-         children: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, gV.F)();
-       return (0, bV.jsxs)("div", {
-         className: "SmpItemHeader",
-         children: [(0, bV.jsx)(ZV.c, {
-           className: "SmpBackButton",
-           onClick: pV,
- ... (13 more removed lines; see GitHub link above)
+     function wU(UU, oU) {
+       const yU = {};
+       if (UU.color !== VU.f.color && (yU.color = (0, VU.l)(UU.color)), UU.opacity !== VU.f.opacity && (yU.opacity = UU.opacity / 100), UU.outline !== VU.f.outline || UU.outlineColor !== VU.f.outlineColor) {
+         const oU = UU.outline,
+           qU = (0, VU.l)(UU.outlineColor);
+         yU.textShadow = oU > 0 ? `-${oU}px 0 ${qU}, 0 ${oU}px ${qU}, ${oU}px 0 ${qU}, 0 -${oU}px ${qU}` : "none"
+       }
+       if (UU.size !== VU.f.size) {
+         const qU = UU.size / 100;
+         yU.fontSize = oU ? `calc(max(1.3rem, 18px) * ${qU})` : `calc(1.3rem * ${qU})`, yU.marginTop = `-${CU}em`, yU.transformOrigin = `50% calc(50% + ${CU}em)`
+       }
+       return yU
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4945-L4953` → after: `L4376-L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4376-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4376-L4381) · [Before (L4945-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4945-L4953)

```diff
-         browser: XV,
-         className: PV,
-         action: tV,
-         above: pV,
-         list: fV,
-         summary: SV,
-         recentLabel: gV,
-         listControls: jV,
-         onBack: ZV
+         settings: oU,
+         touch: yU,
+         inPreview: qU,
+         inEditor: DU,
+         pressed: VU = !1,
+         pressRef: kU
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4955-L4978` → after: `L4383-L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4383-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4383-L4394) · [Before (L4955-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4955-L4978)

```diff
-       return (0, bV.jsxs)("div", {
-         className: IV()("SmpScreen", PV),
-         children: [(0, bV.jsx)(wS, {
-           browser: XV,
-           children: tV
-         }), XV.shown && (0, bV.jsx)(eS, {
-           item: XV.shown,
-           names: XV.names,
-           summary: !XV.loading && SV,
-           onBack: () => {
-             null === ZV || void 0 === ZV || ZV(), XV.searchFor(null)
-           },
-           children: jV
-         }), pV, XV.shown ? fV : (0, bV.jsxs)(bV.Fragment, {
-           children: [(0, bV.jsx)(nS, {
-             browser: XV,
- ... (8 more removed lines; see GitHub link above)
+       return (0, hU.jsx)("div", {
+         className: RU()("Crosshair", {
+           Touch: yU,
+           CrosshairInPreview: qU,
+           CrosshairInEditor: DU || qU
+         }),
+         ref: kU,
+         style: {
+           transform: pU(VU, oU.growOnClick),
+           ...wU(oU, yU)
+         },
+         children: "+"
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4983-L4989` → after: `L4399-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4399-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4399-L4434) · [Before (L4983-L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L4983-L4989)

```diff
-       const PV = VV.map((VV => {
-         let {
-           meta: XV
-         } = VV;
-         return XV.pricePerItem
-       }));
-       return "min" === XV ? Math.min(...PV) : Math.max(...PV)
+       return UU / oU + "px"
+     }
+ 
+     function eU(UU, oU, yU, qU) {
+       return {
+         ...rU(UU, oU, yU),
+         width: FU(UU.w, yU),
+         height: FU(UU.h, yU),
+         background: qU
+       }
+     }
+ 
+     function lU(UU, oU, yU) {
+       return {
+         left: FU(UU.x, oU),
+         top: FU(UU.y, oU),
+ ... (20 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5046-L5071` → after: `L4438-L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4438-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4438-L4442) · [Before (L5046-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5046-L5071)

```diff
-       let {
-         view: XV,
-         onChange: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return (0, bV.jsx)(sf.d, {
-         className: "SmpChoice SmpViewToggle",
-         ariaLabel: tV("smpShop:layout"),
-         options: [{
-           value: "list",
-           label: (0, bV.jsx)(SV.e, {
-             name: "list"
-           }),
-           ariaLabel: tV("smpShop:listView")
- ... (10 more removed lines; see GitHub link above)
+       return UU.arm ? {
+         "data-arm": UU.arm,
+         "data-x": UU.x,
+         "data-y": UU.y
+       } : {}
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5076-L5077` → after: `L4447-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4447-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4447-L4452) · [Before (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5076-L5077)

```diff
-         entries: XV,
-         view: PV
+         settings: oU,
+         inPreview: yU,
+         inEditor: qU,
+         pressed: kU = !1,
+         spread: ZU,
+         spreadRef: nU
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5079-L5263` → after: `L4454-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4454-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4454-L4479) · [Before (L5079-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5079-L5263)

```diff
-       const {
-         t: tV
-       } = (0, gV.F)(), pV = cS(), fV = "grid" === PV;
-       return (0, bV.jsxs)(bV.Fragment, {
-         children: [!fV && (0, bV.jsxs)("div", {
-           className: "SmpColumns",
-           "aria-hidden": "true",
-           children: [(0, bV.jsx)("span", {}), (0, bV.jsx)("span", {
-             children: tV("smpShop:columnItem")
-           }), (0, bV.jsx)("span", {
-             children: tV("smpShop:columnPriceEach")
-           }), (0, bV.jsx)("span", {
-             children: tV("smpShop:columnTotal")
-           })]
-         }), (0, bV.jsx)(bS.e, {
-           lazyLoadedClassName: fV ? "SmpCardGrid" : "SmpList",
- ... (169 more removed lines; see GitHub link above)
+       const TU = (0, DU.useRef)(null),
+         {
+           box: pU,
+           dpr: mU
+         } = function(UU) {
+           const [oU, yU] = (0, DU.useState)({
+             box: {
+               left: 0,
+               top: 0,
+               width: 0,
+               height: 0
+             },
+             dpr: 1
+           });
+           return (0, DU.useLayoutEffect)((() => {
+             const oU = UU.current;
+ ... (10 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5265-L5384` → after: `L4481-L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4481-L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4481-L4509) · [Before (L5265-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5265-L5384)

```diff
-                 children: (0, bV.jsx)(BI, {
-                   item: XV
-                 })
-               }, XV)
-             }))
-           })]
-         }), UV && (0, bV.jsxs)(bV.Fragment, {
-           children: [(0, bV.jsxs)("div", {
-             className: "SmpPickedName",
-             children: [XX, VX && (0, bV.jsx)(JI, {})]
-           }), (0, bV.jsxs)("div", {
-             className: "SmpFormGrid",
-             children: [(0, bV.jsxs)("div", {
-               className: "SmpField",
-               children: [(0, bV.jsxs)("span", {
-                 children: [nV("smpShop:quantity"), "list" === YV && QV && (0, bV.jsx)("small", {
- ... (104 more removed lines; see GitHub link above)
+                 dpr: qU
+               }))
+             };
+             qU();
+             const RU = new ResizeObserver(qU);
+             return RU.observe(oU), window.addEventListener("resize", qU), window.addEventListener("scroll", qU, !0), () => {
+               RU.disconnect(), window.removeEventListener("resize", qU), window.removeEventListener("scroll", qU, !0)
+             }
+           }), [UU]), oU
+         }(TU),
+         CU = (0, DU.useRef)(mU);
+       CU.current = mU;
+       const wU = MU(oU, mU, kU && oU.growOnClick ? PU : 1),
+         KU = function(UU, oU, yU) {
+           const qU = Math.round((UU.left + UU.width / 2) * yU - oU / 2),
+             RU = Math.round((UU.top + UU.height / 2) * yU - oU / 2);
+ ... (13 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5386-L5388` → after: `L4511-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4511-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4511-L4513) · [Before (L5386-L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5386-L5388)

```diff
-                 item: XV.item,
-                 quantity: XV.quantity,
-                 sellPrice: XV.pricePerItem
+                 x: Number(UU.dataset.x),
+                 y: Number(UU.dataset.y),
+                 arm: UU.dataset.arm
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5390-L5429` → after: `L4515-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4515-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4515-L4527) · [Before (L5390-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5390-L5429)

```diff
-             }));
-           return []
-         }(PV.shopInfo).filter((XV => {
-           let {
-             item: PV
-           } = XV;
-           return VV.has(PV)
-         }))
-       }), [PV.shopInfo, kV.catalogue]);
-       return (0, bV.jsx)(sS, {
-         browser: kV,
-         className: "SmpMarketTab",
-         recentLabel: XV("smpShop:recentlyListed"),
-         action: (0, bV.jsx)(ZV.o, {
-           className: "SmpSellButton",
-           onClick: () => {
- ... (24 more removed lines; see GitHub link above)
+             }(oU), UU, CU.current))
+           }))
+         }, () => {
+           nU.current = null
+         }
+       }), [nU]);
+       const JU = null !== ZU && void 0 !== ZU ? ZU : OU.current;
+       return (0, hU.jsx)("div", {
+         ref: TU,
+         className: RU()("CrosshairShapes", {
+           CrosshairInPreview: yU,
+           CrosshairInEditor: qU || yU,
+           CrosshairSpreads: void 0 !== nU
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5431-L5446` → after: `L4529-L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4529-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4529-L4553) · [Before (L5431-L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5431-L5446)

```diff
-         summary: TV && (jV.length > 0 ? XV(1 === jV.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
-           count: jV.length,
-           price: vI(YS(jV, "min"))
-         }) : XV("smpShop:noOneSelling", {
-           item: SS(kV.names, TV)
-         })),
-         list: wV ? (0, bV.jsx)(oI, {
-           grid: UV
-         }) : jV.length > 0 ? (0, bV.jsx)(ES, {
-           entries: jV,
-           view: sV
-         }) : cV ? (0, bV.jsx)(qI, {
-           entry: cV
-         }) : (0, bV.jsx)(oI, {
-           count: 3,
-           grid: UV
+         children: (0, hU.jsx)("div", {
+           className: "CrosshairShapesOrigin",
+           style: {
+             left: KU.x,
+             top: KU.y,
+             opacity: oU.opacity / 100
+           },
+           children: (0, hU.jsxs)("div", {
+             className: "CrosshairShapesPress",
+             children: [wU.ringOutline && (0, hU.jsx)("div", {
+               className: "CrosshairRing",
+               style: lU(wU.ringOutline, mU, sU)
+             }), wU.outlines.map(((UU, oU) => (0, hU.jsx)("div", {
+               className: "CrosshairPart",
+               ...aU(UU),
+               style: eU(UU, JU, mU, sU)
+ ... (9 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5452-L5505` → after: `L4574-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4574-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4574-L4576) · [Before (L5452-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5452-L5505)

```diff
-       let {
-         entries: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), pV = cS(), [fV, IV] = (0, tV.useState)({});
-       return (0, bV.jsx)("div", {
-         className: "SmpList",
-         children: XV.map((VV => {
-           var XV, tV, SV;
-           let {
-             key: gV,
-             item: jV,
-             meta: cV
-           } = VV;
-           const kV = null !== (XV = fV[gV]) && void 0 !== XV ? XV : 1;
- ... (38 more removed lines; see GitHub link above)
+       let oU = 90;
+       for (const yU of UU) oU = 31 * oU + yU & 255;
+       return oU
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5507-L5534` → after: `L4578-L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4578-L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4578-L4579) · [Before (L5507-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5507-L5534)

```diff
-     const dS = (0, tV.memo)((function(VV) {
-       let {
-         itemKey: XV,
-         item: PV,
-         quantity: tV,
-         pricePerItem: pV,
-         tier: fV,
-         selected: SV,
-         onSelect: gV
-       } = VV;
-       return (0, bV.jsxs)("button", {
-         type: "button",
-         className: IV()("SmpInventorySlot", {
-           SmpInventorySlotOn: SV
-         }),
-         title: PV,
- ... (12 more removed lines; see GitHub link above)
+     const hU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       PU = BigInt(hU.length);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5536-L5595` → after: `L4581-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4581-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4581-L4591) · [Before (L5536-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5536-L5595)

```diff
-     function aS() {
-       var VV;
-       const {
-         t: XV
-       } = (0, gV.F)(), PV = cS(), pV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, fV = mI(pV, "sell"), SV = VS(pV, "empty"), [jV, ZV] = (0, tV.useState)(null), [cV, kV] = (0, tV.useState)({}), LV = fV.find((VV => {
-         let {
-           key: XV
-         } = VV;
-         return XV === jV
-       }));
-       return 0 === fV.length ? (0, bV.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, bV.jsx)(hI, {
-           title: SV ? (0, bV.jsx)(EI.b, {
-             text: SV.item.customTitle
-           }) : XV("smpShop:nothingToSell"),
- ... (44 more removed lines; see GitHub link above)
+     function pU(UU, oU) {
+       let yU = 0n;
+       for (const RU of UU) {
+         const UU = hU.indexOf(RU);
+         if (UU < 0) return null;
+         yU = yU * PU + BigInt(UU)
+       }
+       if (yU >> BigInt(8 * oU) !== 0n) return null;
+       const qU = [];
+       for (let RU = 0; RU < oU; RU++) qU.unshift(Number(0xffn & yU)), yU >>= 8n;
+       return qU
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5599-L5655` → after: `L4595-L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4595-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4595-L4617) · [Before (L5599-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5599-L5655)

```diff
-       var XV, PV, tV, pV;
-       let {
-         entry: fV,
-         choice: IV,
-         onChoose: SV
-       } = VV;
-       const {
-         t: jV
-       } = (0, gV.F)(), cV = cS(), {
-         key: kV,
-         item: LV,
-         meta: TV
-       } = fV, wV = pS("dropdown" === (null === (XV = LV.userInput) || void 0 === XV ? void 0 : XV.type) ? LV.userInput.dropdownOptions : []), nV = null === IV ? 0 : -(0, nI.b)(LV, IV);
-       return (0, bV.jsxs)(bV.Fragment, {
-         children: [(0, bV.jsx)(BI, {
-           item: TV.item,
- ... (41 more removed lines; see GitHub link above)
+       let oU = "shapes" === UU.style ? 1 : 0;
+       DU.forEach(((yU, qU) => {
+         UU[yU] && (oU |= 1 << qU + 1)
+       }));
+       const yU = [oU];
+       for (const RU of kU) {
+         const oU = (0, qU.j)(RU, UU[RU]);
+         yU.push(oU >> 16 & 255, oU >> 8 & 255, 255 & oU)
+       }
+       for (const RU of VU) {
+         const {
+           min: oU,
+           step: DU
+         } = qU.c[RU];
+         yU.push(Math.round(((0, qU.j)(RU, UU[RU]) - oU) / DU))
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5662-L5683` → after: `L4621-L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4621-L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4621-L4625) · [Before (L5662-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5662-L5683)

```diff
-       let {
-         count: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), tV = (0, eV.d)().userContext.getPlayerRanks().includes(RV.h.rank), pV = (0, uS.g)(), fV = tV ? zS.m : zS.h;
-       return (0, bV.jsxs)("h3", {
-         className: "SmpSectionTitle SmpListingsTitle",
-         children: [PV(XV > fV ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
-           count: XV,
-           limit: fV
-         }), !tV && pV && (0, bV.jsxs)("button", {
-           type: "button",
-           className: "SmpLink SmpHyperLimit",
-           onClick: () => {
-             (0, vS.t)("smpListings", "hyperLimit")
- ... (6 more removed lines; see GitHub link above)
+       for (const oU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ZU}})`, "gi"))) {
+         const UU = wU(pU(oU[1], MU));
+         if (UU) return UU
+       }
+       return null
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5686` → after: `L4628-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4628-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4628-L4739) · [Before (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5686)

```diff
-     function BS() {
+     function wU(UU) {
+       if (!UU || UU.length !== MU || TU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
+       const oU = UU[0],
+         yU = {
+           ...qU.f,
+           style: 1 & oU ? "shapes" : "classic"
+         };
+       DU.forEach(((UU, qU) => {
+         yU[UU] = 0 !== (oU & 1 << qU + 1)
+       }));
+       let RU = 1;
+       for (const qU of kU) yU[qU] = UU[RU] << 16 | UU[RU + 1] << 8 | UU[RU + 2], RU += 3;
+       for (const DU of VU) {
+         const {
+           min: oU,
+           step: VU
+ ... (96 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5689-L5782` → after: `L4742-L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4742-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4742-L4762) · [Before (L5689-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5689-L5782)

```diff
-         t: XV
-       } = (0, gV.F)(), PV = cS(), tV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, pV = mI(tV, "collect"), fV = mI(tV, "myListing"), IV = (VV, XV) => PV.isPending(VV) || !1 === XV.canBuy;
-       return (0, bV.jsxs)("div", {
-         className: "SmpScreen",
-         children: [(0, bV.jsx)("h3", {
-           className: "SmpSectionTitle",
-           children: XV("smpShop:readyToCollect")
-         }), pV.length > 0 ? (0, bV.jsx)("div", {
-           className: "SmpList",
-           children: pV.map((VV => {
-             var tV, pV;
-             let {
-               key: fV,
-               item: SV,
-               meta: gV
-             } = VV;
- ... (78 more removed lines; see GitHub link above)
+         min: DU,
+         max: VU,
+         step: kU
+       } = qU[UU];
+       if (!Number.isFinite(oU)) return RU[UU];
+       const MU = (null !== (yU = String(kU).split(".")[1]) && void 0 !== yU ? yU : "").length,
+         ZU = Number((Math.round(oU / kU) * kU).toFixed(MU));
+       return Math.min(VU, Math.max(DU, ZU))
+     }
+ 
+     function VU(UU, oU, yU) {
+       const qU = "number" === typeof yU ? DU(oU, yU) : yU;
+       return {
+         ...UU,
+         [oU]: qU
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5786-L5797` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4766) · [Before (L5786-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5786-L5797)

```diff
-       let {
-         done: XV,
-         of: PV
-       } = VV;
-       return (0, bV.jsx)("span", {
-         className: "SmpProgress",
-         children: (0, bV.jsx)("i", {
-           style: {
-             width: `${Math.min(100,XV/Math.max(1,PV)*100)}%`
-           }
-         })
-       })
+       return kU(UU, RU)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5801-L5870` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4770) · [Before (L5801-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5801-L5870)

```diff
-       var XV, PV, tV;
-       let {
-         entry: pV,
-         choice: fV,
-         onChoose: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, gV.F)(), jV = cS(), {
-         key: cV,
-         item: kV,
-         meta: LV
-       } = pV, TV = "dropdown" === (null === (XV = kV.userInput) || void 0 === XV ? void 0 : XV.type) ? kV.userInput.dropdownOptions : [], wV = !0 === LV.processing, nV = null !== LV.creator && (LV.owned > 0 || wV), eV = nV && LV.owned > 0 ? pS(TV) : [], sV = null === fV ? 0 : nul … [truncated]
-       return (0, bV.jsxs)("div", {
-         className: "SmpRow SmpOrderRow",
-         children: [(0, bV.jsx)(BI, {
- ... (54 more removed lines; see GitHub link above)
+       return `#${UU.toString(16).padStart(6,"0")}`
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5873-L5926` → after: `L4773-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4773-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4773-L4775) · [Before (L5873-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5873-L5926)

```diff
-     function hS() {
-       var VV;
-       const {
-         t: XV
-       } = (0, gV.F)(), PV = cS(), pV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, fV = VS(pV, "search"), IV = VS(pV, "creator"), SV = mI(pV, "order"), jV = VS(pV, "empty"), cV = TS(fV, SV.length > 0 || null !== jV), [kV, LV] = (0, tV.useStat … [truncated]
-       return (0, bV.jsx)(sS, {
-         browser: cV,
-         recentLabel: XV("smpShop:recentOrders"),
-         action: (0, bV.jsx)(ZV.o, {
-           onClick: () => {
-             LV((VV => !VV))
-           },
-           children: XV("smpShop:createOrder")
-         }),
-         above: kV && (0, bV.jsx)(KS, {
-           mode: "order",
- ... (38 more removed lines; see GitHub link above)
+     function nU(UU) {
+       const oU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
+       return oU ? parseInt(oU[1], 16) : null
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L5930-L6003` → after: `L4792-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4792-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4792-L4797) · [Before (L5930-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L5930-L6003)

```diff
-       var VV;
-       const {
-         t: XV
-       } = (0, gV.F)(), PV = cS(), tV = mI(null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, "myOrder");
-       return 0 === tV.length ? (0, bV.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, bV.jsx)(hI, {
-           title: XV("smpShop:noOrders"),
-           children: XV("smpShop:noOrdersHint")
-         })
-       }) : (0, bV.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, bV.jsx)("div", {
-           className: "SmpList",
-           children: tV.map((VV => {
-             let {
- ... (58 more removed lines; see GitHub link above)
+       if (null === MU) {
+         var UU;
+         const oU = RU.k.getItem(kU);
+         MU = null !== (UU = "string" === typeof oU ? (0, DU.f)(oU) : null) && void 0 !== UU ? UU : VU.f
+       }
+       return MU
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6007-L6197` → after: `L4801-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4801-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4801-L4802) · [Before (L6007-L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6007-L6197)

```diff
-       var XV, PV, pV, fV;
-       const {
-         show: jV,
-         shopInfo: ZV,
-         selectedCategoryKey: cV
-       } = VV, {
-         t: kV
-       } = (0, gV.F)(), LV = null !== cV && void 0 !== cV ? cV : "", TV = HI(ZV, LV), wV = null === (XV = ZV[LV]) || void 0 === XV ? void 0 : XV.items, nV = null !== TV, [eV, sV] = (0, tV.useState)({}), [YV, UV] = (0, tV.useState)([]), [CV, lV] = (0, tV.useState)(!1), [EV, OV] = ( … [truncated]
-         items: wV,
-         pending: eV,
-         shopInfo: ZV,
-         active: nV,
-         show: jV,
-         canAfford: VV.canAfford,
-         buy: VV.buy
-       });
- ... (175 more removed lines; see GitHub link above)
+       MU = UU, (0, VU.n)(UU) ? RU.k.removeItem(kU) : RU.k.setItem(kU, (0, DU.g)(UU));
+       for (const oU of ZU) oU()
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6203-L6212` → after: `L4805-L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4805-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4805-L4815) · [Before (L6203-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6203-L6212)

```diff
-     function xS(VV) {
-       const XV = [];
-       for (const PV in VV) {
-         const tV = VV[PV].loadout;
-         tV && XV.push({
-           categoryKey: PV,
-           config: tV
-         })
-       }
-       return XV.sort(((VV, XV) => HS(VV.config) - HS(XV.config)))
+     function hU() {
+       const [UU, oU] = (0, qU.useState)(nU);
+       return (0, qU.useEffect)((() => {
+         const UU = () => {
+           oU(nU())
+         };
+         return UU(), yU = UU, ZU.add(yU), () => {
+           ZU.delete(yU)
+         };
+         var yU
+       }), []), UU
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6215-L6216` → after: `L4834-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4834-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4834-L4849) · [Before (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6215-L6216)

```diff
-     function HS(VV) {
-       return "gun" === VV.slot ? 0 : VV.tier
+     function ZU() {
+       const UU = RU,
+         oU = DU,
+         yU = UU - oU / 2,
+         qU = (2 * UU - 2 * oU) / (2 * MU - 1),
+         VU = [];
+       for (const RU of [-yU, yU])
+         for (const DU of [-yU, yU])
+           for (let yU = 0; yU < MU; yU++) {
+             const kU = -UU + oU + qU * (2 * yU + .5);
+             VU.push([qU, oU, oU, kU, RU, DU]), VU.push([oU, qU, oU, RU, kU, DU]), VU.push([oU, oU, qU, RU, DU, kU])
+           }
+       for (const RU of [-yU, yU])
+         for (const UU of [-yU, yU])
+           for (const qU of [-yU, yU]) VU.push([oU, oU, oU, RU, UU, qU]);
+       return VU
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6219-L6222` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4863-L4864) · [Before (L6219-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6219-L6222)

```diff
-     function mS(VV) {
-       const XV = [];
-       for (const PV of (0, zI.q)(VV)) VV[PV].loadout ? XV.includes(yS) || XV.push(yS) : XV.push(PV);
-       return XV
+     function ZU() {
+       return "visible" === document.visibilityState && "inGame" === qU.e.get("gameState") && (0, DU.v)()
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6226-L6237` → after: `L4868-L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4868-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4868-L4883) · [Before (L6226-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6226-L6237)

```diff
-       const PV = [];
-       for (const tV in VV) {
-         const pV = VV[tV].loadout;
-         (null === pV || void 0 === pV ? void 0 : pV.kind) === XV && PV.push({
-           key: tV,
-           item: VV[tV],
-           meta: pV
-         })
-       }
-       return PV.sort(((VV, XV) => {
-         const PV = Pg(VV.meta) - Pg(XV.meta);
-         return 0 !== PV ? PV : VV.meta.free !== XV.meta.free ? VV.meta.free ? -1 : 1 : VV.key.localeCompare(XV.key)
+       (0, VU.q)() || function(UU, oU, yU) {
+         let qU = 0;
+         const RU = setInterval((() => {
+           oU() && (qU += MU, qU >= UU && (clearInterval(RU), yU()))
+         }), MU)
+       }(kU, ZU, (() => {
+         oU().then((() => {
+           UU(`saved for the player after ${kU/1e3} s of play`), (0, VU.D)(), RU.m.MT("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
+         }))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6240` → after: `L4886-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4886-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4886-L4890) · [Before (L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6240)

```diff
-     const Xg = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
+   },
+   36270: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(oU * UU.length))]
+     }
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6243` → after: `L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4893) · [Before (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6243)

```diff
-       return "gun" === VV.kind ? Xg.indexOf(VV.gunClass) : 0
+       return UU.toFixed(1)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6245` → after: `L4895-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4895-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4895-L4912) · [Before (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6245)

```diff
-     const tg = ["damage", "fireRate", "accuracy"];
+     yU.d(oU, {
+       e: () => RU,
+       h: () => qU
+     })
+   },
+   40875: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU,
+       f: () => nU,
+       g: () => eU,
+       i: () => FU,
+       j: () => KU
+     });
+     var qU = yU(6145),
+       RU = yU(36270),
+       DU = yU(4308);
+ ... (2 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6247-L6260` → after: `L4914-L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4914-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4914-L4915) · [Before (L6247-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6247-L6260)

```diff
-     function pg(VV, XV) {
-       var PV, tV, pV;
-       const fV = AS.e[VV];
-       if (!fV) return null;
-       const IV = {
-         ...fV,
-         ...XV
-       };
-       return {
-         damage: IV.damage * (null !== (PV = IV.shotPelletCount) && void 0 !== PV ? PV : 1),
-         fireRate: fg(IV.fireRate, null !== (tV = IV.burstCount) && void 0 !== tV ? tV : 1, null !== (pV = IV.burstDelay) && void 0 !== pV ? pV : 0),
-         accuracy: -(IV.altInaccuracyStanding + IV.altInaccuracyFromShot),
-         clipSize: IV.clipSize
-       }
+     function MU(UU) {
+       return [...UU].sort(((UU, oU) => UU - oU))
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6264` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L4920) · [Before (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6264)

```diff
-       return 6e4 * XV / (6e4 / VV + (XV - 1) * PV)
+       return `${UU},${oU},${yU}`
```
