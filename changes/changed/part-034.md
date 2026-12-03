# Changed — Bundle Modifications Report (Part 034 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `34 / 90` (**364** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/727.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/727.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688)

#### 3. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/727.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/727.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "fxaaVertexShader",
-       DU = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "passCubePixelShader",
+       gU = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/728.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/728.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/728.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/728.js#L4-L18)

```diff
-   67021: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     yU(56318), yU(56325);
-     const RU = "pbrUboDeclaration",
-       DU = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67044: (UU, oU, yU) => {
+   67552: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/728.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/728.js#L20)

```diff
-       pbrPixelShader: () => ay
+       fxaaPixelShaderWGSL: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/728.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/728.js#L22-L242)

```diff
-     var qU = yU(43243),
-       RU = yU(56517),
-       DU = yU(56526),
-       VU = yU(56529),
-       kU = yU(56511);
-     const MU = "pbrFragmentDeclaration",
-       ZU = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     qU.c.IncludesShadersStore[MU] || (qU.c.IncludesShadersStore[MU] = ZU);
-     const nU = {
-       name: MU,
-       shader: ZU
-     };
-     var TU = yU(56318),
-       hU = yU(56325),
-       PU = yU(67021),
-       pU = yU(56367),
- ... (205 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "fxaaPixelShader",
+       gU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/729.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/729.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/729.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/729.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/729.js#L4-L6)

```diff
-   67036: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   67558: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       fxaaVertexShaderWGSL: () => pU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/729.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/729.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/729.js#L8-L195)

```diff
-     var qU = yU(43243);
-     const RU = "harmonicsFunctions",
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67091: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "hdrFilteringFunctions",
-       DU = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "fxaaVertexShader",
+       gU = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/730.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/730.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143)

#### 1. `bundles/preprod.bloxd.io/chunks/js/730.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/730.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/730.js#L4-L6)

```diff
-   67036: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   67560: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       fxaaPixelShader: () => pU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/730.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/730.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/730.js#L8-L115)

```diff
-     var qU = yU(43243);
-     const RU = "harmonicsFunctions",
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67244: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     yU(56318), yU(56325);
-     const RU = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "fxaaPixelShader",
+       gU = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/731.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/731.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/731.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/731.js#L4-L18)

```diff
-   67129: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     yU(56656), yU(56663);
-     const RU = "pbrUboDeclaration",
-       DU = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67149: (UU, oU, yU) => {
+   67563: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/731.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/731.js#L20)

```diff
-       pbrPixelShaderWGSL: () => Cy
+       fxaaVertexShader: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/731.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/731.js#L22-L222)

```diff
-     var qU = yU(43243),
-       RU = yU(56838),
-       DU = yU(56840),
-       VU = yU(56848),
-       kU = yU(56656),
-       MU = yU(56663),
-       ZU = yU(67129),
-       nU = yU(56700),
-       TU = yU(67157),
-       hU = yU(56851),
-       PU = yU(56876);
-     const pU = "samplerFragmentAlternateDeclaration",
-       mU = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     qU.c.IncludesShadersStoreWGSL[pU] || (qU.c.IncludesShadersStoreWGSL[pU] = mU);
-     const CU = {
-       name: pU,
- ... (185 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "fxaaVertexShader",
+       gU = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/732.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/732.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/732.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/732.js#L4)

```diff
-   67141: (UU, oU, yU) => {
+   67573: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/732.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/732.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "harmonicsFunctions",
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635);
+     FU(56938), FU(56940);
+     const aU = "pbrUboDeclaration",
+       gU = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L17-L73` → after: `L18-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L18-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/732.js#L18-L150) · [Before (L17-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/732.js#L17-L73)

```diff
-   67196: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "hdrFilteringFunctions",
-       DU = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67171: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
- ... (41 more removed lines; see GitHub link above)
+   67592: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       pbrPixelShader: () => sF
+     });
+     var tU = FU(43635),
+       aU = FU(57130),
+       gU = FU(57136),
+       pU = FU(57142),
+       nU = FU(57127);
+     const NU = "pbrFragmentDeclaration",
+       dU = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     tU.b.IncludesShadersStore[NU] || (tU.b.IncludesShadersStore[NU] = dU);
+     const AU = {
+       name: NU,
+       shader: dU
+     };
+ ... (117 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L75-L210` → after: `L152-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L152-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/732.js#L152-L242) · [Before (L75-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/732.js#L75-L210)

```diff
-       DU = "var reflectanceF0: f32=reflectivityOut.reflectanceF0;var specularEnvironmentR0: vec3f=reflectivityOut.colorReflectanceF0;var specularEnvironmentR90: vec3f= reflectivityOut.reflectanceF90;\n#ifdef ALPHAFRESNEL\nvar reflectance90: f32=fresnelGrazingReflectance(reflectan … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67210: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     yU(67204);
-     const RU = "pbrClusteredLightingFunctions",
-       DU = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nlightData: vec4f,\nsliceRange: vec2u,\nV: vec3f,\nN: vec3f,\nposW: vec3f,\nsurfaceAlbedo: vec3f,\nreflectivityOut: refle … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
- ... (120 more removed lines; see GitHub link above)
+       zu = "float reflectanceF0=reflectivityOut.reflectanceF0;vec3 specularEnvironmentR0=reflectivityOut.colorReflectanceF0;vec3 specularEnvironmentR90=reflectivityOut.colorReflectanceF90;\n#ifdef ALPHAFRESNEL\nfloat reflectance90=fresnelGrazingReflectance(reflectanceF0);specular … [truncated]
+     tU.b.IncludesShadersStore[cu] || (tU.b.IncludesShadersStore[cu] = zu);
+     const Ju = {
+         name: cu,
+         shader: zu
+       },
+       Su = "pbrClusteredLightingFunctions",
+       Zu = "#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\n#include<clusteredLightingFunctions>\n#define inline\nlightingInfo computeClusteredLighting(\nsampler2D lightDataTexture,\nsampler2D tileMaskTexture,\nvec4 lightData,\nivec2 sliceRange,\nvec3 V,\nvec3 N,\nvec3 posW, … [truncated]
+     tU.b.IncludesShadersStore[Su] || (tU.b.IncludesShadersStore[Su] = Zu);
+     const ju = {
+       name: Su,
+       shader: Zu
+     };
+     var Qu = FU(57234),
+       ru = FU(67660),
+       Iu = FU(57236);
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/733.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/733.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760)

#### 1. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L4)

```diff
-   67141: (UU, oU, yU) => {
+   67583: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L6)

```diff
-       d: () => VU
+       e: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L8)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L10-L11` → after: `L10-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L10-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L10-L89) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L10-L11)

```diff
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+       gU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67645: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "hdrFilteringFunctions",
+       gU = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+ ... (64 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L17` → after: `L95-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L95-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L95-L108) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L17)

```diff
-   67304: (UU, oU, yU) => {
+   67636: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "pbrDirectLightingFalloffFunctions",
+       gU = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67651: (UU, uU, FU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L21-L25` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L112-L115) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L21-L25)

```diff
-     var qU = yU(43243);
-     yU(56656), yU(56663);
-     const RU = "openpbrUboDeclaration",
-       DU = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635);
+     const aU = "pbrDirectLightingFunctions",
+       gU = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{vec3 diffuse;\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmission;\n#endif\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef CLEARCOAT\nvec4 clearCoat;\n#endif\n#ifdef SHEEN\nvec3 sheen;\n#endif\n};float adjus … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L31-L33` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L121-L123) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L31-L33)

```diff
-   67295: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       openpbrVertexShaderWGSL: () => EU
+   67630: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L35-L51` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L125-L129) · [Before (L35-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L35-L51)

```diff
-     var qU = yU(43243),
-       RU = yU(56656),
-       DU = yU(56663),
-       VU = yU(67304),
-       kU = yU(56670),
-       MU = yU(56700),
-       ZU = yU(56675),
-       nU = yU(67134),
-       TU = yU(56680),
-       hU = yU(56686),
-       PU = yU(56688),
-       pU = yU(56696),
-       mU = yU(56704),
-       CU = yU(67141);
-     const wU = "openpbrNormalMapVertexDeclaration",
-       KU = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     FU(57160);
+     const aU = "pbrDirectLightingSetupFunctions",
+       gU = "struct preLightingInfo\n{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;\n#ifdef IRIDESCENCE … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L55-L74` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L133-L143) · [Before (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L55-L74)

```diff
-     };
-     var eU = yU(56717),
-       lU = yU(56721),
-       sU = yU(56727),
-       rU = yU(56734),
-       aU = yU(56743),
-       OU = yU(56746),
-       JU = yU(56748),
-       GU = yU(56750),
-       YU = yU(56759),
-       QU = yU(56767),
-       AU = yU(56776),
-       HU = yU(56778),
-       bU = yU(56782),
-       xU = yU(56784),
-       NU = yU(56788),
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   67598: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     FU(56978);
+     const aU = "pbrFragmentExtraDeclaration",
+       gU = "varying vec3 vPositionW;\n#if DEBUGMODE>0\nvarying vec4 vClipSpacePosition;\n#endif\n#include<mainUVVaryingDeclaration>[1..7]\n#ifdef NORMAL\nvarying vec3 vNormalW;\n#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)\nvarying vec3 vEnvironment … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L78-L88` → after: `L147-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L147-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/733.js#L147-L195) · [Before (L78-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/733.js#L78-L88)

```diff
-     };
-     var LU = yU(56808),
-       IU = yU(56812),
-       BU = yU(56814),
-       jU = yU(56818),
-       SU = yU(56827);
-     const dU = "openpbrVertexShader",
-       uU = "#define OPENPBR_VERTEX_SHADER\n#include<openpbrUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribu … [truncated]
-     qU.c.ShadersStoreWGSL[dU] || (qU.c.ShadersStoreWGSL[dU] = uU);
-     const XU = [RU.c, DU.d, VU.e, kU.d, MU.c, ZU.e, nU.d, TU.c, hU.b, PU.d, pU.e, mU.b, CU.d, FU, eU.e, lU.c, sU.b, rU.b, aU.c, OU.c, JU.e, GU.d, YU.c, QU.c, AU.c, HU.b, bU.d, xU.c, NU.b, zU.d, gU, LU.c, IU.e, BU.d, jU.e, SU.d];
-     for (const WU of XU) qU.c.IncludesShadersStoreWGSL[WU.name] || (qU.c.IncludesShadersStoreWGSL[WU.name] = WU.shader);
+     }
+   },
+   67606: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "pbrFragmentReflectionDeclaration",
+       gU = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67628: (UU, uU, FU) => {
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/734.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/734.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L4-L17)

```diff
-   67261: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "openpbrDielectricReflectance",
-       DU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67270: (UU, oU, yU) => {
+   67583: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L21-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L8-L11) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L21-L24)

```diff
-     var qU = yU(43243);
-     const RU = "openpbrGeometryInfo",
-       DU = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "harmonicsFunctions",
+       gU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L30` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L17) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L30)

```diff
-   67276: (UU, oU, yU) => {
+   67778: (UU, uU, FU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L32-L71` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L19) · [Before (L32-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L32-L71)

```diff
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "openpbrIblFunctions",
-       DU = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67287: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
- ... (24 more removed lines; see GitHub link above)
+       c: () => pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L73-L74` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L21-L22) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L73-L74)

```diff
-     var qU = yU(43243);
-     yU(56318), yU(56325);
+     var tU = FU(43635);
+     FU(56938), FU(56940);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L77` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L25) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L77)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L83` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L31) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L83)

```diff
-   67256: (UU, oU, yU) => {
+   67575: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L85` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L33) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L85)

```diff
-       c: () => VU
+       b: () => pU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L87-L90` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L35-L38) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L87-L90)

```diff
-     var qU = yU(43243);
-     const RU = "sceneFragmentDeclaration",
-       DU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "pbrBRDFFunctions",
+       gU = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L96` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L44) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L96)

```diff
-   67249: (UU, oU, yU) => {
+   67771: (UU, uU, FU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L98` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L46) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L98)

```diff
-       openpbrPixelShader: () => Zy
+       openpbrVertexShader: () => uu
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L100-L173` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L48-L51) · [Before (L100-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L100-L173)

```diff
-     var qU = yU(43243),
-       RU = yU(56517),
-       DU = yU(56526),
-       VU = yU(56529),
-       kU = yU(67256),
-       MU = yU(56511);
-     const ZU = "openpbrFragmentDeclaration",
-       nU = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     qU.c.IncludesShadersStore[ZU] || (qU.c.IncludesShadersStore[ZU] = nU);
-     const TU = {
-       name: ZU,
-       shader: nU
-     };
-     var hU = yU(56318),
-       PU = yU(56325),
-       pU = yU(67244),
- ... (58 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "sceneVertexDeclaration",
+       gU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L178-L182` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L56-L59) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L178-L182)

```diff
-     var Do = yU(67270),
-       Vo = yU(67276);
-     const ko = "openpbrVolumeFunctions",
-       Mo = "struct OpenPBRHomogeneousVolume {vec3 extinction_coeff; \nvec3 ss_albedo; \nvec3 multi_scatter_color; \nvec3 absorption_coeff; \nvec3 scatter_coeff; \nfloat anisotropy; };OpenPBRHomogeneousVolume computeOpenPBRTransmissionVolume(\nin vec3 transmission_color,\nin float … [truncated]
-     qU.c.IncludesShadersStore[ko] || (qU.c.IncludesShadersStore[ko] = Mo);
+     var nU = FU(56932);
+     const NU = "openpbrVertexDeclaration",
+       dU = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     tU.b.IncludesShadersStore[NU] || (tU.b.IncludesShadersStore[NU] = dU);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L187-L264` → after: `L64-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L64-L79) · [Before (L187-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L187-L264)

```diff
-     var no = yU(56616),
-       To = yU(67104);
-     const ho = "openpbrNormalMapFragment",
-       Po = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(GEOMETRY_NORMAL)\nfloat normalScale=vGeometryNormalInfos.y;\n#else\nfloat n … [truncated]
-     qU.c.IncludesShadersStore[ho] || (qU.c.IncludesShadersStore[ho] = Po);
-     const po = {
-         name: ho,
-         shader: Po
-       },
-       mo = "openpbrBlockNormalFinal",
-       Co = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
-     qU.c.IncludesShadersStore[mo] || (qU.c.IncludesShadersStore[mo] = Co);
-     const wo = {
-         name: mo,
-         shader: Co
-       },
- ... (62 more removed lines; see GitHub link above)
+     var oU = FU(56938),
+       WU = FU(56940),
+       KU = FU(67778),
+       xU = FU(56945),
+       LU = FU(56978),
+       eU = FU(56950),
+       bU = FU(67575),
+       qU = FU(56958),
+       CU = FU(56962),
+       vU = FU(56968),
+       iU = FU(56971),
+       sU = FU(56987),
+       GU = FU(67583);
+     const PU = "openpbrNormalMapVertexDeclaration",
+       hU = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     tU.b.IncludesShadersStore[PU] || (tU.b.IncludesShadersStore[PU] = hU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L269-L274` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L84-L101) · [Before (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L269-L274)

```diff
-     var io = yU(56635),
-       fo = yU(56641),
-       Uy = yU(67107);
-     const oy = "openpbrBlockPrePass",
-       yy = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
-     qU.c.IncludesShadersStore[oy] || (qU.c.IncludesShadersStore[oy] = yy);
+     var yU = FU(57005),
+       cU = FU(57007),
+       zU = FU(57010),
+       JU = FU(57019),
+       SU = FU(57022),
+       ZU = FU(57030),
+       jU = FU(57032),
+       QU = FU(57035),
+       rU = FU(57037),
+       IU = FU(57046),
+       kU = FU(57054),
+       BU = FU(57061),
+       MU = FU(57063),
+       XU = FU(57069),
+       RU = FU(57076);
+     const fU = "openpbrNormalMapVertex",
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L279-L285` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/734.js#L106-L115) · [Before (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/734.js#L279-L285)

```diff
-     var Ry = yU(56645),
-       Dy = yU(67114);
-     const Vy = "openpbrPixelShader",
-       ky = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
-     qU.c.ShadersStore[Vy] || (qU.c.ShadersStore[Vy] = ky);
-     const My = [RU.c, DU.b, VU.c, kU.c, MU.b, TU, hU.e, PU.c, pU.e, mU.c, CU.b, wU.e, KU.e, FU.c, eU.e, rU, aU.d, OU.e, JU.e, GU.c, YU.c, QU.d, AU.c, HU.e, bU.e, xU.e, NU.b, zU.c, vU.d, tU.b, gU.d, LU.e, IU.c, BU.c, jU.c, uU, WU, cU.b, iU.d, oo, Ro, Do.e, Vo.e, Zo, no.b, To.d, po … [truncated]
-     for (const ny of My) qU.c.IncludesShadersStore[ny.name] || (qU.c.IncludesShadersStore[ny.name] = ny.shader);
+     var TU = FU(57094),
+       HU = FU(57103),
+       mU = FU(57108),
+       wU = FU(57112),
+       YU = FU(57120);
+     const VU = "openpbrVertexShader",
+       DU = "#define OPENPBR_VERTEX_SHADER\n#define CUSTOM_VERTEX_EXTENSION\nprecision highp float;\n#include<__decl__openpbrVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#end … [truncated]
+     tU.b.ShadersStore[VU] || (tU.b.ShadersStore[VU] = DU);
+     const Uu = [pU, nU.b, AU, oU.e, WU.e, KU.c, xU.c, LU.e, eU.d, bU.b, qU.b, CU.b, vU.c, iU.d, sU.e, GU.e, EU, yU.b, cU.e, zU.e, JU.b, SU.c, ZU.d, jU.e, QU.e, rU.b, IU.e, kU.c, BU.c, MU.d, XU.b, RU.b, OU, TU.d, HU.c, mU.b, wU.d, YU.d];
+     for (const Fu of Uu) tU.b.IncludesShadersStore[Fu.name] || (tU.b.IncludesShadersStore[Fu.name] = Fu.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/735.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/735.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326)

#### 1. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L4)

```diff
-   67309: (UU, oU, yU) => {
+   67679: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L6)

```diff
-       d: () => VU
+       c: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "openpbrDielectricReflectance",
-       DU = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635);
+     FU(57293), FU(57296);
+     const aU = "pbrUboDeclaration",
+       gU = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     tU.b.IncludesShadersStoreWGSL[aU] || (tU.b.IncludesShadersStoreWGSL[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L17-L45` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L18-L20) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L17-L45)

```diff
-   67314: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "openpbrGeometryInfo",
-       DU = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67316: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
- ... (13 more removed lines; see GitHub link above)
+   67698: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       pbrPixelShaderWGSL: () => xF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L47-L50` → after: `L22-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L22-L35) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L47-L50)

```diff
-     var qU = yU(43243);
-     const RU = "openpbrSubsurfaceLayerData",
-       DU = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(57491),
+       gU = FU(57496),
+       pU = FU(57501),
+       nU = FU(57293),
+       NU = FU(57296),
+       dU = FU(67679),
+       AU = FU(57342),
+       oU = FU(67700),
+       WU = FU(57508),
+       KU = FU(57532);
+     const xU = "samplerFragmentAlternateDeclaration",
+       LU = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     tU.b.IncludesShadersStoreWGSL[xU] || (tU.b.IncludesShadersStoreWGSL[xU] = LU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L54-L63` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L39-L43) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L54-L63)

```diff
-     }
-   },
-   67318: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "openpbrTransmissionLayerData",
-       DU = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     };
+     var bU = FU(67705);
+     const qU = "pbrFragmentSamplersDeclaration",
+       CU = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     tU.b.IncludesShadersStoreWGSL[qU] || (tU.b.IncludesShadersStoreWGSL[qU] = CU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L67-L77` → after: `L47-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L47-L76) · [Before (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L67-L77)

```diff
-     }
-   },
-   67304: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     yU(56656), yU(56663);
-     const RU = "openpbrUboDeclaration",
-       DU = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     };
+     var iU = FU(57540),
+       sU = FU(57567),
+       GU = FU(57391),
+       PU = FU(57571),
+       hU = FU(57553),
+       EU = FU(57309),
+       yU = FU(67707),
+       cU = FU(67711),
+       zU = FU(67720),
+       JU = FU(57546),
+       SU = FU(57528),
+       ZU = FU(67691),
+       jU = FU(57514),
+       QU = FU(67728),
+       rU = FU(67734),
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L79-L101` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L78-L83) · [Before (L79-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L79-L101)

```diff
-       name: RU,
-       shader: DU
-     }
-   },
-   67306: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       openpbrPixelShaderWGSL: () => ky
-     });
-     var qU = yU(43243),
-       RU = yU(56838),
-       DU = yU(56840),
-       VU = yU(56848),
-       kU = yU(56656),
-       MU = yU(56663),
-       ZU = yU(67304),
-       nU = yU(56700),
- ... (7 more removed lines; see GitHub link above)
+         name: mU,
+         shader: wU
+       },
+       VU = "pbrBlockReflectivity",
+       DU = "struct reflectivityOutParams\n{microSurface: f32,\nroughness: f32,\ndiffuseRoughness: f32,\nreflectanceF0: f32,\nreflectanceF90: vec3f,\ncolorReflectanceF0: vec3f,\ncolorReflectanceF90: vec3f,\n#ifdef METALLICWORKFLOW\nsurfaceAlbedo: vec3f,\nmetallic: f32,\nspecularWe … [truncated]
+     tU.b.IncludesShadersStoreWGSL[VU] || (tU.b.IncludesShadersStoreWGSL[VU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L103-L130` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L85-L90) · [Before (L103-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L103-L130)

```diff
-       name: mU,
-       shader: CU
-     };
-     var KU = yU(56889),
-       FU = yU(56917),
-       eU = yU(56746),
-       lU = yU(56926),
-       sU = yU(56899),
-       rU = yU(56675),
-       aU = yU(67162),
-       OU = yU(67171),
-       JU = yU(67179),
-       GU = yU(56892),
-       YU = yU(56872),
-       QU = yU(67141),
-       AU = yU(56854),
- ... (12 more removed lines; see GitHub link above)
+         name: VU,
+         shader: DU
+       },
+       uu = "pbrBlockAmbientOcclusion",
+       Fu = "struct ambientOcclusionOutParams\n{ambientOcclusionColor: vec3f,\n#if DEBUGMODE>0 && defined(AMBIENT)\nambientOcclusionColorMap: vec3f\n#endif\n};\n#define pbr_inline\nfn ambientOcclusionBlock(\n#ifdef AMBIENT\nambientOcclusionColorMap_: vec3f,\nvAmbientInfos: vec4f\n … [truncated]
+     tU.b.IncludesShadersStoreWGSL[uu] || (tU.b.IncludesShadersStoreWGSL[uu] = Fu);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L135-L137` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L95-L97) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L135-L137)

```diff
-       SU = "openpbrNormalMapFragmentFunctions",
-       dU = "#if defined(GEOMETRY_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)\n#endif\n#if defined(GEOMETRY_COAT_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMA … [truncated]
-     qU.c.IncludesShadersStoreWGSL[SU] || (qU.c.IncludesShadersStoreWGSL[SU] = dU);
+       au = "pbrBlockAlphaFresnel",
+       gu = "#ifdef ALPHAFRESNEL\n#if defined(ALPHATEST) || defined(ALPHABLEND)\nstruct alphaFresnelOutParams\n{alpha: f32};fn faceforward(N: vec3<f32>,I: vec3<f32>,Nref: vec3<f32>)->vec3<f32> {return select(N,-N,dot(Nref,I)>0.0);}\n#define pbr_inline\nfn alphaFresnelBlock(\nnorma … [truncated]
+     tU.b.IncludesShadersStoreWGSL[au] || (tU.b.IncludesShadersStoreWGSL[au] = gu);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L139-L146` → after: `L99-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L99-L104) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L139-L146)

```diff
-       name: SU,
-       shader: dU
-     };
-     var XU = yU(56882),
-       EU = yU(67309);
-     const WU = "openpbrConductorReflectance",
-       cU = "#define pbr_inline\nfn conductorReflectance(baseColor: vec3f,specularColor: vec3f,specularWeight: f32)->ReflectanceParams\n{var outParams: ReflectanceParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeigh … [truncated]
-     qU.c.IncludesShadersStoreWGSL[WU] || (qU.c.IncludesShadersStoreWGSL[WU] = cU);
+         name: au,
+         shader: gu
+       },
+       nu = "pbrBlockAnisotropic",
+       Nu = "#ifdef ANISOTROPIC\nstruct anisotropicOutParams\n{anisotropy: f32,\nanisotropicTangent: vec3f,\nanisotropicBitangent: vec3f,\nanisotropicNormal: vec3f,\n#if DEBUGMODE>0 && defined(ANISOTROPIC_TEXTURE)\nanisotropyMapData: vec3f\n#endif\n};\n#define pbr_inline\nfn aniso … [truncated]
+     tU.b.IncludesShadersStoreWGSL[nu] || (tU.b.IncludesShadersStoreWGSL[nu] = Nu);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L151-L153` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L109-L111) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L151-L153)

```diff
-       fU = "openpbrAmbientOcclusionFunctions",
-       Uo = "fn compute_specular_occlusion(n_dot_v: f32,metallic: f32,ambient_occlusion: f32,roughness: f32)->f32\n{let specular_occlusion: f32=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlusion,1.0,metallic*squar … [truncated]
-     qU.c.IncludesShadersStoreWGSL[fU] || (qU.c.IncludesShadersStoreWGSL[fU] = Uo);
+       Au = "pbrBlockReflection",
+       ou = "#ifdef REFLECTION\nstruct reflectionOutParams\n{environmentRadiance: vec4f\n,environmentIrradiance: vec3f\n#ifdef REFLECTIONMAP_3D\n,reflectionCoords: vec3f\n#else\n,reflectionCoords: vec2f\n#endif\n#ifdef SS_TRANSLUCENCY\n#ifdef USESPHERICALFROMREFLECTIONMAP\n#if !de … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Au] || (tU.b.IncludesShadersStoreWGSL[Au] = ou);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L155-L162` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L113-L118) · [Before (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L155-L162)

```diff
-       name: fU,
-       shader: Uo
-     };
-     var yo = yU(67314),
-       qo = yU(67316);
-     const Ro = "openpbrVolumeFunctions",
-       Do = "struct OpenPBRHomogeneousVolume {extinction_coeff: vec3f, \nss_albedo: vec3f, \nmulti_scatter_color: vec3f, \nabsorption_coeff: vec3f, \nscatter_coeff: vec3f, \nanisotropy: f32, };fn computeOpenPBRTransmissionVolume(\ntransmission_color: vec3f,\ntransmission_depth: f3 … [truncated]
-     qU.c.IncludesShadersStoreWGSL[Ro] || (qU.c.IncludesShadersStoreWGSL[Ro] = Do);
+         name: Au,
+         shader: ou
+       },
+       Ku = "pbrBlockSheen",
+       xu = "#ifdef SHEEN\nstruct sheenOutParams\n{sheenIntensity: f32\n,sheenColor: vec3f\n,sheenRoughness: f32\n#ifdef SHEEN_LINKWITHALBEDO\n,surfaceAlbedo: vec3f\n#endif\n#if defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)\n,sheenAlbedoScaling: f32\n#endif\n#if defined … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Ku] || (tU.b.IncludesShadersStoreWGSL[Ku] = xu);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L164-L171` → after: `L120-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L120-L125) · [Before (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L164-L171)

```diff
-       name: Ro,
-       shader: Do
-     };
-     var ko = yU(56931),
-       Mo = yU(67223);
-     const Zo = "openpbrNormalMapFragment",
-       no = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(GEOMETRY_NORMAL)\nvar normalScale: f32=uniforms.vGeometryNormalI … [truncated]
-     qU.c.IncludesShadersStoreWGSL[Zo] || (qU.c.IncludesShadersStoreWGSL[Zo] = no);
+         name: Ku,
+         shader: xu
+       },
+       eu = "pbrBlockClearcoat",
+       bu = "struct clearcoatOutParams\n{specularEnvironmentR0: vec3f,\nconservationFactor: f32,\nclearCoatNormalW: vec3f,\nclearCoatAARoughnessFactors: vec2f,\nclearCoatIntensity: f32,\nclearCoatRoughness: f32,\n#ifdef REFLECTION\nfinalClearCoatRadianceScaled: vec3f,\n#endif\n#if … [truncated]
+     tU.b.IncludesShadersStoreWGSL[eu] || (tU.b.IncludesShadersStoreWGSL[eu] = bu);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L176-L178` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L130-L132) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L176-L178)

```diff
-       ho = "openpbrBlockNormalFinal",
-       Po = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
-     qU.c.IncludesShadersStoreWGSL[ho] || (qU.c.IncludesShadersStoreWGSL[ho] = Po);
+       Cu = "pbrBlockIridescence",
+       vu = "struct iridescenceOutParams\n{iridescenceIntensity: f32,\niridescenceIOR: f32,\niridescenceThickness: f32,\nspecularEnvironmentR0: vec3f};\n#ifdef IRIDESCENCE\nfn iridescenceBlock(\nvIridescenceParams: vec4f\n,viewAngle_: f32\n,specularEnvironmentR0: vec3f\n#ifdef IRI … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Cu] || (tU.b.IncludesShadersStoreWGSL[Cu] = vu);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L183-L185` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L137-L139) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L183-L185)

```diff
-       mo = "openpbrBaseLayerData",
-       Co = "var base_color=vec3f(0.8);var base_metalness: f32=0.0;var base_diffuse_roughness: f32=0.0;var specular_weight: f32=1.0;var specular_roughness: f32=0.3;var specular_color: vec3f=vec3f(1.0);var specular_roughness_anisotropy: f32=0.0;var specular_ior: f32=1.5;var alpha:  … [truncated]
-     qU.c.IncludesShadersStoreWGSL[mo] || (qU.c.IncludesShadersStoreWGSL[mo] = Co);
+       su = "pbrBlockSubSurface",
+       Gu = "struct subSurfaceOutParams\n{specularEnvironmentReflectance: vec3f,\n#ifdef SS_REFRACTION\nfinalRefraction: vec3f,\nsurfaceAlbedo: vec3f,\n#ifdef SS_LINKREFRACTIONTOTRANSPARENCY\nalpha: f32,\n#endif\nrefractionOpacity: f32,\n#endif\n#ifdef SS_TRANSLUCENCY\ntransmittan … [truncated]
+     tU.b.IncludesShadersStoreWGSL[su] || (tU.b.IncludesShadersStoreWGSL[su] = Gu);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L190-L194` → after: `L144-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L144-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L144-L157) · [Before (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L190-L194)

```diff
-     var Ko = yU(67318),
-       Fo = yU(67324);
-     const eo = "openpbrCoatLayerData",
-       so = "var coat_weight: f32=0.0f;var coat_color: vec3f=vec3f(1.0f);var coat_roughness: f32=0.0f;var coat_roughness_anisotropy: f32=0.0f;var coat_ior: f32=1.6f;var coat_darkening: f32=1.0f;var geometry_coat_tangent: vec2f=vec2f(1.0f,0.0f);\n#ifdef COAT_WEIGHT\nvar coatWeightF … [truncated]
-     qU.c.IncludesShadersStoreWGSL[eo] || (qU.c.IncludesShadersStoreWGSL[eo] = so);
+     var hu = FU(57576),
+       Eu = FU(67755),
+       yu = FU(57581);
+     const cu = "pbrBlockNormalFinal",
+       zu = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
+     tU.b.IncludesShadersStoreWGSL[cu] || (tU.b.IncludesShadersStoreWGSL[cu] = zu);
+     const Ju = {
+       name: cu,
+       shader: zu
+     };
+     var Su = FU(57593);
+     const Zu = "pbrBlockLightmapInit",
+       ju = "#ifdef LIGHTMAP\nvar lightmapColor: vec4f=TEXRD(lightmapSampler,lightmapSamplerSampler,fragmentInputs.vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor=vec4f(fromRGBD(lightmapColor),lightmapColor.a);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor=vec4f(toLinear … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Zu] || (tU.b.IncludesShadersStoreWGSL[Zu] = ju);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L199-L201` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L162-L164) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L199-L201)

```diff
-       ao = "openpbrThinFilmLayerData",
-       Oo = "#ifdef THIN_FILM\nvar thin_film_weight: f32=uniforms.vThinFilmWeight;var thin_film_thickness: f32=uniforms.vThinFilmThickness.r*1000.0f; \nvar thin_film_ior: f32=uniforms.vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nvar thinFilmWeightFromTexture: f32=TEXRD(thinFilmWeightSa … [truncated]
-     qU.c.IncludesShadersStoreWGSL[ao] || (qU.c.IncludesShadersStoreWGSL[ao] = Oo);
+       ru = "pbrBlockGeometryInfo",
+       Iu = "var NdotVUnclamped: f32=dot(normalW,viewDirectionW);var NdotV: f32=absEps(NdotVUnclamped);var alphaG: f32=convertRoughnessToAverageSlope(roughness);var AARoughnessFactors: vec2f=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#en … [truncated]
+     tU.b.IncludesShadersStoreWGSL[ru] || (tU.b.IncludesShadersStoreWGSL[ru] = Iu);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L206-L208` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L169-L171) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L206-L208)

```diff
-       Go = "openpbrFuzzLayerData",
-       Yo = "var fuzz_weight: f32=0.0f;var fuzz_color: vec3f=vec3f(1.0f);var fuzz_roughness: f32=0.0f;\n#ifdef FUZZ\n#ifdef FUZZ_WEIGHT\nlet fuzzWeightFromTexture: vec4f=TEXRD(fuzzWeightSampler,fuzzWeightSamplerSampler,fragmentInputs.vFuzzWeightUV+uvOffset);\n#endif\n#ifdef FUZZ_C … [truncated]
-     qU.c.IncludesShadersStoreWGSL[Go] || (qU.c.IncludesShadersStoreWGSL[Go] = Yo);
+       Bu = "pbrBlockReflectance",
+       Mu = "#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)\nvar baseSpecularEnvironmentReflectance: vec3f=getReflectanceFromBRDFWithEnvLookup(vec3f(reflectanceF0),vec3f(reflectivityOut.reflectanceF90),environmentBrdf);\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPE … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Bu] || (tU.b.IncludesShadersStoreWGSL[Bu] = Mu);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L213-L215` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L176-L178) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L213-L215)

```diff
-       Ao = "openpbrAmbientOcclusionData",
-       Ho = "var ambient_occlusion: vec3f=vec3f(1.0f,1.0f,1.0f);var specular_ambient_occlusion: f32=1.0f;var coat_specular_ambient_occlusion: f32=1.0f;\n#ifdef AMBIENT_OCCLUSION\nvar ambientOcclusionFromTexture: vec3f=TEXRD(ambientOcclusionSampler,ambientOcclusionSamplerSampler,fr … [truncated]
-     qU.c.IncludesShadersStoreWGSL[Ao] || (qU.c.IncludesShadersStoreWGSL[Ao] = Ho);
+       Ru = "pbrBlockDirectLighting",
+       fu = "var diffuseBase: vec3f=vec3f(0.,0.,0.);\n#ifdef SS_TRANSLUCENCY\nvar diffuseTransmissionBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef SPECULARTERM\nvar specularBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef CLEARCOAT\nvar clearCoatBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#i … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Ru] || (tU.b.IncludesShadersStoreWGSL[Ru] = fu);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L220-L230` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L183-L186) · [Before (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L220-L230)

```diff
-     var xo = yU(56947);
-     const No = "openpbrBackgroundTransmission",
-       zo = "var slab_translucent_background: vec4f=vec4f(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{let refractionLOD: f32=min(transmission_roughness,0.8)*uniforms.vBackgroundRefractionInfos.x;let lodTexelSize: f32=pow(2.0f,refractionLOD-uniforms.vBackgroundRefractionInfos.x);\ … [truncated]
-     qU.c.IncludesShadersStoreWGSL[No] || (qU.c.IncludesShadersStoreWGSL[No] = zo);
-     const vo = {
-         name: No,
-         shader: zo
-       },
-       to = "openpbrEnvironmentLighting",
-       go = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvar coatAbsorption=vec3f(1.0f);var coatIblFresnel: f32=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);let hemisphere_avg_fresnel: f32=coatRefle … [truncated]
-     qU.c.IncludesShadersStoreWGSL[to] || (qU.c.IncludesShadersStoreWGSL[to] = go);
+     var Ou = FU(57596);
+     const Tu = "pbrBlockFinalLitComponents",
+       Hu = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvar baseSpecularEnergyConservationFactor: vec3f=getEnergyConservationFactor(vec3f(reflectanceF0),environmentBrdf);var coloredEnergyConservationFactor: vec3f=getEnergyCons … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Tu] || (tU.b.IncludesShadersStoreWGSL[Tu] = Hu);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L235-L237` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L191-L193) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L235-L237)

```diff
-       Io = "openpbrDirectLightingInit",
-       Bo = "#ifdef LIGHT{X}\nvar preInfo{X}: preLightingInfo;var preInfoCoat{X}: preLightingInfo;let lightColor{X}: vec4f=light{X}.vLightDiffuse;var shadow{X}: f32=1.0f;\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X} … [truncated]
-     qU.c.IncludesShadersStoreWGSL[Io] || (qU.c.IncludesShadersStoreWGSL[Io] = Bo);
+       wu = "pbrBlockFinalUnlitComponents",
+       Yu = "var finalDiffuse: vec3f=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nf … [truncated]
+     tU.b.IncludesShadersStoreWGSL[wu] || (tU.b.IncludesShadersStoreWGSL[wu] = Yu);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L242-L244` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L198-L200) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L242-L244)

```diff
-       So = "openpbrDirectLighting",
-       uo = "#ifdef LIGHT{X}\n{var slab_diffuse: vec3f=vec3f(0.f,0.f,0.f);var slab_translucent: vec3f=vec3f(0.f,0.f,0.f);var slab_glossy: vec3f=vec3f(0.f,0.f,0.f);var specularFresnel: f32=0.0f;var specularColoredFresnel: vec3f=vec3f(0.f,0.f,0.f);var slab_metal: vec3f=vec3f(0.f,0.f … [truncated]
-     qU.c.IncludesShadersStoreWGSL[So] || (qU.c.IncludesShadersStoreWGSL[So] = uo);
+       Du = "pbrBlockFinalColorComposition",
+       UF = "var finalColor: vec4f= vec4f(\n#ifndef UNLIT\n#ifdef REFLECTION\nfinalIrradiance +\n#endif\n#ifdef SPECULARTERM\nfinalSpecularScaled +\n#endif\n#ifdef SHEEN\nfinalSheenScaled +\n#endif\n#ifdef CLEARCOAT\nfinalClearCoatScaled +\n#endif\n#ifdef REFLECTION\nfinalRadiance … [truncated]
+     tU.b.IncludesShadersStoreWGSL[Du] || (tU.b.IncludesShadersStoreWGSL[Du] = UF);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L249-L255` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L205-L211) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L249-L255)

```diff
-     var Eo = yU(56961),
-       Wo = yU(56969),
-       co = yU(67232),
-       io = yU(56974);
-     const fo = "openpbrBlockPrePass",
-       Uy = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
-     qU.c.IncludesShadersStoreWGSL[fo] || (qU.c.IncludesShadersStoreWGSL[fo] = Uy);
+     var FF = FU(57605),
+       tF = FU(57609),
+       aF = FU(67760),
+       gF = FU(57617);
+     const pF = "pbrBlockPrePass",
+       nF = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
+     tU.b.IncludesShadersStoreWGSL[pF] || (tU.b.IncludesShadersStoreWGSL[pF] = nF);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L260-L266` → after: `L216-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/735.js#L216-L222) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/735.js#L260-L266)

```diff
-     var yy = yU(56983),
-       qy = yU(67234);
-     const Ry = "openpbrPixelShader",
-       Dy = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<openpbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n# … [truncated]
-     qU.c.ShadersStoreWGSL[Ry] || (qU.c.ShadersStoreWGSL[Ry] = Dy);
-     const Vy = [RU.c, DU.e, VU.c, kU.c, MU.d, ZU.e, nU.c, TU.d, hU.e, PU.c, pU.c, wU, KU.b, FU.d, eU.c, lU.e, sU.d, rU.e, aU.b, OU.e, JU.e, GU.b, YU.b, QU.d, AU.c, HU.c, bU.c, xU.d, NU.c, zU.b, vU.b, tU.c, gU.e, LU.c, jU, uU, XU.b, EU.d, iU, oo, yo.e, qo.e, Vo, ko.b, Mo.d, To, po … [truncated]
-     for (const My of Vy) qU.c.IncludesShadersStoreWGSL[My.name] || (qU.c.IncludesShadersStoreWGSL[My.name] = My.shader);
+     var dF = FU(57624),
+       AF = FU(67762);
+     const oF = "pbrPixelShader",
+       WF = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<pbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n#include< … [truncated]
+     tU.b.ShadersStoreWGSL[oF] || (tU.b.ShadersStoreWGSL[oF] = WF);
+     const KF = [aU.b, gU.d, pU.b, nU.e, NU.d, dU.c, AU.e, oU.c, WU.b, KU.d, eU, bU.d, vU, iU.d, sU.e, GU.c, PU.e, hU.b, EU.c, yU.d, cU.b, zU.e, JU.d, SU.b, ZU.c, jU.c, QU.b, rU.d, IU.c, kU.c, BU.b, MU.b, XU.b, RU.b, fU.d, lU.d, OU.c, TU.c, HU.d, YU, Uu, tu, pu, du, Wu, Lu, qu, iu … [truncated]
+     for (const LF of KF) tU.b.IncludesShadersStoreWGSL[LF.name] || (tU.b.IncludesShadersStoreWGSL[LF.name] = LF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/736.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/736.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/736.js` (Changed code · before: `L4-L11` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/736.js#L4-L210) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/736.js#L4-L11)

```diff
-   67351: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       textureMergerPixelShaderWGSL: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "textureMergerPixelShader",
-       DU = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
+   67691: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "harmonicsFunctions",
+       gU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     tU.b.IncludesShadersStoreWGSL[aU] || (tU.b.IncludesShadersStoreWGSL[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67736: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/737.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/737.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L4` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/737.js#L4-L31) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/737.js#L4)

```diff
-   67354: (UU, oU, yU) => {
+   67691: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "harmonicsFunctions",
+       gU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     tU.b.IncludesShadersStoreWGSL[aU] || (tU.b.IncludesShadersStoreWGSL[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67829: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L6` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/737.js#L33) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/737.js#L6)

```diff
-       textureMergerPixelShader: () => VU
+       openpbrVertexShaderWGSL: () => mU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L8-L11` → after: `L35-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L35-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/737.js#L35-L88) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/737.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "textureMergerPixelShader",
-       DU = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(57293),
+       gU = FU(57296),
+       pU = FU(67829),
+       nU = FU(57300),
+       NU = FU(57342),
+       dU = FU(57309),
+       AU = FU(67688),
+       oU = FU(57318),
+       WU = FU(57324),
+       KU = FU(57332),
+       xU = FU(57334),
+       LU = FU(57345),
+       eU = FU(67691);
+     const bU = "openpbrNormalMapVertexDeclaration",
+       qU = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/738.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/738.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393)

#### 1. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/738.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/738.js#L4)

```diff
-   67356: (UU, oU, yU) => {
+   67795: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "openpbrDielectricReflectance",
+       gU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67803: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L6` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/738.js#L98) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/738.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => VU
+       openpbrPixelShader: () => nF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L8-L11` → after: `L100-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/738.js#L100-L285) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/738.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "proceduralVertexShader",
-       DU = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(57130),
+       gU = FU(57136),
+       pU = FU(57142),
+       nU = FU(67790),
+       NU = FU(57127);
+     const dU = "openpbrFragmentDeclaration",
+       AU = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
+     tU.b.IncludesShadersStore[dU] || (tU.b.IncludesShadersStore[dU] = AU);
+     const oU = {
+       name: dU,
+       shader: AU
+     };
+     var WU = FU(56938),
+       KU = FU(56940),
+       xU = FU(67778),
+ ... (170 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/739.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/739.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26)

#### 1. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/739.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/739.js#L4)

```diff
-   67362: (UU, oU, yU) => {
+   67837: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "openpbrDielectricReflectance",
+       gU = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     tU.b.IncludesShadersStoreWGSL[aU] || (tU.b.IncludesShadersStoreWGSL[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67843: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L6` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/739.js#L85) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/739.js#L6)

```diff
-       proceduralVertexShader: () => VU
+       openpbrPixelShaderWGSL: () => gF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L8-L11` → after: `L87-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/739.js#L87-L266) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/739.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "proceduralVertexShader",
-       DU = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(57491),
+       gU = FU(57496),
+       pU = FU(57501),
+       nU = FU(57293),
+       NU = FU(57296),
+       dU = FU(67829),
+       AU = FU(57342),
+       oU = FU(67700),
+       WU = FU(57508),
+       KU = FU(57532),
+       xU = FU(67705);
+     const LU = "openpbrFragmentSamplersDeclaration",
+       eU = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
+     tU.b.IncludesShadersStoreWGSL[LU] || (tU.b.IncludesShadersStoreWGSL[LU] = eU);
+     const bU = {
+ ... (164 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/740.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/740.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534)

#### 1. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/740.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/740.js#L4)

```diff
-   67374: (UU, oU, yU) => {
+   67890: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/740.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/740.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => VU
+       textureMergerPixelShaderWGSL: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/740.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/740.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "greasedLinePixelShader",
-       DU = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
+     var tU = FU(43635);
+     const aU = "textureMergerPixelShader",
+       gU = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
+     tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/741.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/741.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770)

#### 1. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/741.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/741.js#L4)

```diff
-   67382: (UU, oU, yU) => {
+   67896: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/741.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/741.js#L6)

```diff
-       greasedLinePixelShader: () => VU
+       textureMergerPixelShader: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/741.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/741.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "greasedLinePixelShader",
-       DU = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "textureMergerPixelShader",
+       gU = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
+     tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/742.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/742.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/742.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/742.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/742.js#L4)

```diff
-   67390: (UU, oU, yU) => {
+   67905: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/742.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/742.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/742.js#L6-L7)

```diff
-       rebuildScenePbrPipelines: () => kU,
-       rebuildSceneRenderables: () => MU
+       proceduralVertexShaderWGSL: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/742.js` (Changed code · before: `L9-L192` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/742.js#L8-L14) · [Before (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/742.js#L9-L192)

```diff
-     var qU = yU(56175),
-       RU = (UU, oU) => UU.order - oU.order,
-       DU = 8,
-       VU = UU => MU(UU);
-     async function kU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await ZU(UU, "pbr", oU)
-     }
-     async function MU(UU) {
-       await ZU(UU, void 0, !1)
-     }
-     async function ZU(UU, oU, kU) {
-       const MU = UU;
-       if (!MU._built && !kU) return;
-       const ZU = MU._lightListVersion ?? 0,
-         nU = MU.surface.engine,
- ... (168 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "proceduralVertexShader",
+       gU = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
+     tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/92.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/92.js` (1679 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4-L23` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4-L21) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4-L23)

```diff
-   39942: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU
-     });
-     var qU = yU(39951);
- 
-     function RU() {
-       const UU = {},
-         oU = (oU, yU) => {
-           UU[oU] = {
-             type: "Item",
-             textureInfo: "off_roader",
-             heldItemGlb: yU,
-             weight: 1,
-             heldItemScale: 1,
-             stackable: !1
- ... (4 more removed lines; see GitHub link above)
+   11321: (UU, uU) => {
+     uU.e = 8, uU.k = function(UU, uU, FU, tU) {
+       if (!Array.isArray(UU)) return !!UU;
+       uU -= Math.floor(uU), FU -= Math.floor(FU), tU -= Math.floor(tU);
+       for (var aU = 0; aU < UU.length; aU += 6)
+         if (uU >= UU[aU] && uU < UU[aU + 3] && FU >= UU[aU + 1] && FU < UU[aU + 4] && tU >= UU[aU + 2] && tU < UU[aU + 5]) return !0;
+       return !1
+     }, uU.h = function(UU) {
+       for (var uU = [], FU = 0; FU < UU.length; FU++) {
+         var tU = UU[FU];
+         if (2 !== tU.length || 3 !== tU[0].length || 3 !== tU[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var aU = 0; aU < 3; aU++) {
+           var gU = tU[0][aU],
+             pU = tU[1][aU];
+           if (!Number.isInteger(gU) || !Number.isInteger(pU) || gU < 0 || pU > 8 || gU >= pU) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           uU[6 * FU + aU] = gU / 8, uU[6 * FU + aU + 3] = pU / 8
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L27` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L25) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L27)

```diff
-   39916: (UU, oU, yU) => {
+   11390: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L29-L31` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L27-L29) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L29-L31)

```diff
-       b: () => VU,
-       c: () => MU,
-       e: () => ZU,
+       D: () => WU,
+       d: () => tU,
+       f: () => aU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L34` → after: `L33-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L33-L39) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L34)

```diff
-       l: () => CU
+       n: () => nU,
+       o: () => pU,
+       p: () => gU,
+       s: () => KU,
+       w: () => LU,
+       y: () => xU,
+       z: () => dU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L36-L39` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L41-L46) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L36-L39)

```diff
-     var qU = yU(411),
-       RU = yU(727),
-       DU = yU(415);
-     const VU = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
+     const tU = 51 == FU.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       aU = .002,
+       gU = 2,
+       pU = 3,
+       nU = .5,
+       NU = 200;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L41-L42` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L48-L50) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L41-L42)

```diff
-     function kU(UU, oU) {
-       return "" === oU ? UU : `${UU} ${oU}`
+     function dU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU;
+       return Math.max(0, Math.min((FU - UU) * tU, uU))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L45-L50` → after: `L53-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L53-L61) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L45-L50)

```diff
-     function MU(UU, oU, yU, RU) {
-       const DU = UU.replace((0, qU.Te)(oU.material), (0, qU.Te)(yU));
-       if (oU.kind === RU || "" === oU.kind) return DU;
-       const VU = (0, qU.Te)(oU.kind);
-       if (!DU.includes(VU)) throw new Error(`Cannot name assets for "${kU(yU,RU)}": "${DU}" has no "${VU}" to replace`);
-       return DU.replace(VU, (0, qU.Te)(RU))
+     function AU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU;
+       const gU = [];
+       let pU = uU;
+       for (const aU of UU) {
+         const UU = dU(aU.at, pU, FU, tU);
+         gU.push(UU), pU = UU - nU
+       }
+       return gU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L53-L57` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L64-L66) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L53-L57)

```diff
-     function ZU(UU) {
-       return UU.creativeKinds ? UU.creativeKinds.flatMap((oU => UU.materials.map((UU => kU(UU, oU))))) : UU.materials.flatMap((oU => UU.kinds.filter((oU => {
-         var yU;
-         return !(null !== (yU = UU.hiddenKinds) && void 0 !== yU && yU.includes(oU))
-       })).map((UU => kU(oU, UU)))))
+     function oU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
+       return 0 === UU.length ? 1 / 0 : UU[0].at + uU / FU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L60-L61` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L69-L76) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L60-L61)

```diff
-     function nU(UU, oU) {
-       return UU.flatMap((UU => UU.kinds.includes(oU) ? UU.materials.map((UU => kU(UU, oU))) : []))
+     function WU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU,
+         gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+       const pU = AU(UU, uU, FU, tU),
+         [nU] = UU.splice(gU, 1);
+       return pU.splice(gU, 1), UU.forEach(((UU, uU) => {
+         UU.at = FU - pU[uU] / tU
+       })), nU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L63-L76` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L78-L83) · [Before (L63-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L63-L76)

```diff
-     const TU = {
-       name: "diamondVariants",
-       materials: DU.i,
-       kinds: DU.f.map((UU => UU.trimStart())),
-       inheritsFrom: UU => ({
-         material: "Diamond",
-         kind: UU
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (UU, oU) => {
-         if ("Fragment" === oU) return {
-           translationKey: "Magmasteel" === UU ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
-         }
+ 
+     function KU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU;
+       for (let aU = oU(UU, uU, tU); aU <= FU; aU = oU(UU, uU, tU)) {
+         const FU = WU(UU, uU, aU, tU);
+         FU.at = aU, UU.push(FU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L78` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L85) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L78)

```diff
-     };
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L80` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L87) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L80)

```diff
-     function hU(UU) {
+     function xU(UU, uU, FU) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L82` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L89-L90) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L82)

```diff
-         translationKey: `item:${(0,qU.Pe)(UU)}`
+         name: UU,
+         at: FU - uU / (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L85-L106` → after: `L93-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L93-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L93-L115) · [Before (L85-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L85-L106)

```diff
-     const PU = {
-         name: "decorativeArmour",
-         materials: DU.d,
-         kinds: RU.c,
-         inheritsFrom: UU => ({
-           material: "Diamond",
-           kind: UU
-         }),
-         displayName: hU
-       },
-       pU = {
-         name: "keys",
-         materials: ["Wooden", "Stone", "Iron", "Gold", "Diamond"],
-         kinds: ["Key"],
-         metadata: () => ({
-           type: "Item",
- ... (6 more removed lines; see GitHub link above)
+ 
+     function LU(UU, uU, FU, tU, gU) {
+       let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : aU;
+       const nU = AU(UU, uU, gU, pU);
+       let NU = 0;
+       UU.forEach(((UU, uU) => {
+         UU.at = gU - nU[uU] / pU, nU[uU] > tU && (NU = uU + 1)
+       })), FU.at = gU - tU / pU, UU.splice(NU, 0, FU)
+     }
+     const eU = "baf2BeltLines",
+       bU = "baf2BeltMoves"
+   },
+   11419: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       g: () => gU,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L108-L129` → after: `L117-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L117-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L117-L132) · [Before (L108-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L108-L129)

```diff
-         Staff: "Club",
-         Shard: "Fragment"
-       },
-       CU = [TU, PU, {
-         name: "elemental",
-         materials: DU.j,
-         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...RU.c],
-         inheritsFrom: UU => {
-           var oU;
-           return {
-             material: "Diamond",
-             kind: null !== (oU = mU[UU]) && void 0 !== oU ? oU : UU
-           }
-         },
-         hiddenKinds: ["Crossbow Charged"],
-         displayName: hU,
- ... (6 more removed lines; see GitHub link above)
+         road: "Dash Road",
+         line: "Dash Lane Line",
+         centre: "Dash Centre Line"
+       };
+ 
+     function pU(UU) {
+       return `${gU.road} ${UU}`
+     }
+ 
+     function nU(UU) {
+       return `${gU.line} ${UU}`
+     }
+ 
+     function NU(UU) {
+       return `${gU.centre} ${UU}`
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L131` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L134) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L131)

```diff
-   39906: (UU, oU, yU) => {
+   11397: (UU, uU, FU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L138-L139` → after: `L152-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L152-L156) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L138-L139)

```diff
-       r: () => YU,
-       v: () => aU
+       q: () => GU,
+       s: () => PU,
+       t: () => WU,
+       x: () => oU,
+       y: () => KU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L141-L151` → after: `L158-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L158-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L158-L181) · [Before (L141-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L141-L151)

```diff
-     var qU = yU(411),
-       RU = yU(11155),
-       DU = yU(5835),
-       VU = yU(11120),
-       kU = yU(11146),
-       MU = yU(39909),
-       ZU = yU(39916),
-       nU = yU(39925),
-       TU = yU(39929),
-       hU = yU(39942);
-     const PU = 16,
+     var tU = FU(721);
+     const aU = {
+         "Belt Lift": 1,
+         "Belt Drop": -1
+       },
+       gU = "Belt Tunnel",
+       pU = 5,
+       nU = "|exit";
+ 
+     function NU(UU, uU) {
+       return uU ? `${gU}|meta|rot${UU}${nU}` : 1 === UU ? gU : `${gU}|meta|rot${UU}`
+     }
+ 
+     function dU(UU) {
+       return UU.endsWith(nU) && UU.startsWith(`${gU}|`)
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L153-L155` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L183-L185) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L153-L155)

```diff
-         comboWindowMs: 800,
-         comboMultipliers: [.5, 2 / 3, 5 / 6, 1],
-         backstabAngle: 2 * Math.PI / 3
+         leftRight: "",
+         leftFront: "|leftFront",
+         frontRight: "|frontRight"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L158` → after: `L188-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L188-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L188-L625) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L158)

```diff
-         "Wood Pickaxe": {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
+       },
+       LU = "|right";
+ 
+     function eU(UU) {
+       return UU.split("|")[0] !== oU ? null : UU.endsWith(KU.leftFront) ? "leftFront" : UU.endsWith(KU.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function bU(UU, uU, FU) {
+       return function(UU) {
+         const uU = eU(UU);
+         return null === uU ? [] : xU[uU]
+       }(UU).map((UU => "right" === UU ? [FU, -uU] : "left" === UU ? [-FU, uU] : [uU, FU]))
+     }
+ ... (422 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L160` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L627-L628) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L160)

```diff
-             translationKey: "item:woodPickaxe"
+             translationKey: "item:colouredChalkStairs",
+             params: uU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L168` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L631-L632) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L168)

```diff
-             translationKey: "item:pickaxeDescription"
+             translationKey: "item:colouredChalkStairsDescription",
+             params: uU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L170-L175` → after: `L634-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L634-L642) · [Before (L170-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L170-L175)

```diff
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 2,
-           level: 1
-         },
-         "Stone Pickaxe": {
+           ttb: 850,
+           textureInfo: `chalk_${(0,WU.Fe)(UU)}`,
+           harvestType: "rock"
+         }
+       })), ...(0, bU.s)("Chalk Bricks", (UU => {
+         const uU = {
+           colour: `$t(colour:${(0,WU.Fe)(UU)})`
+         };
+         return {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L177` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L644-L645) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L177)

```diff
-             translationKey: "item:stonePickaxe"
+             translationKey: "item:colouredChalkBricksStairs",
+             params: uU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L185` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L648-L649) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L185)

```diff
-             translationKey: "item:pickaxeDescription"
+             translationKey: "item:colouredChalkBricksStairsDescription",
+             params: uU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L187-L190` → after: `L651-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L651-L658) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L187-L190)

```diff
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 3.5,
-           level: 2
+           ttb: 850,
+           textureInfo: `chalk_bricks_${(0,WU.Fe)(UU)}`,
+           harvestType: "rock"
+         }
+       }))],
+       yU = {
+         displayName: {
+           translationKey: "item:chest"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L192-L207` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L660-L667) · [Before (L192-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L192-L207)

```diff
-         "Iron Pickaxe": {
-           displayName: {
-             translationKey: "item:ironPickaxe"
-           },
-           type: "Tool",
-           textureInfo: "iron_pickaxe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 27,
-           description: {
-             translationKey: "item:pickaxeDescription"
-           },
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 6,
-           level: 3
+         ttb: 3e3,
+         harvestType: "wood"
+       },
+       cU = {
+         Unloaded: {
+           ttb: 100,
+           textureInfo: "unloaded",
+           harvestType: "granule"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L209` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L669) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L209)

```diff
-         "Gold Pickaxe": {
+         Dirt: {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L211` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L671) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L211)

```diff
-             translationKey: "item:goldPickaxe"
+             translationKey: "item:dirt"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L213-L224` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L673-L675) · [Before (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L213-L224)

```diff
-           type: "Tool",
-           textureInfo: "golden_pickaxe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 30,
-           description: {
-             translationKey: "item:pickaxeDescription"
-           },
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 7,
-           level: 4
+           ttb: 600,
+           textureInfo: "dirt",
+           harvestType: "granule"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L226` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L677) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L226)

```diff
-         "Diamond Pickaxe": {
+         "Messy Dirt": {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L228-L236` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L679) · [Before (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L228-L236)

```diff
-             translationKey: "item:diamondPickaxe"
-           },
-           type: "Tool",
-           textureInfo: "diamond_pickaxe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 32,
-           description: {
-             translationKey: "item:pickaxeDescription"
+             translationKey: "item:messyDirt"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L238-L241` → after: `L681-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L681-L683) · [Before (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L238-L241)

```diff
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 8,
-           level: 5
+           ttb: 600,
+           textureInfo: "coarse_dirt",
+           harvestType: "granule"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L243` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L685) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L243)

```diff
-         "Moonstone Pickaxe": {
+         "Grass Block": {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L245-L253` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L687) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L245-L253)

```diff
-             translationKey: "item:moonstonePickaxe"
-           },
-           type: "Tool",
-           textureInfo: "moonstone_pickaxe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 32,
-           description: {
-             translationKey: "item:moonstonePickaxeDescription"
+             translationKey: "item:grassBlock"
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L255-L258` → after: `L689-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L689-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L689-L696) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L255-L258)

```diff
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 9,
-           level: 5
+           ttb: 720,
+           textureInfo: ["grass_block_side", "grass_top", "dirt"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L260` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L698) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L260)

```diff
-         "Golem Pickaxe": {
+         Sand: {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L262-L270` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L700) · [Before (L262-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L262-L270)

```diff
-             translationKey: "item:golemPickaxe"
-           },
-           type: "Tool",
-           textureInfo: "golem_pickaxe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 32,
-           description: {
-             translationKey: "item:golemPickaxeDescription"
+             translationKey: "item:sand"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L272-L275` → after: `L702-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L702-L708) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L272-L275)

```diff
-           stackable: !1,
-           harvests: "rock",
-           multiplier: 8,
-           level: 5
+           ttb: 600,
+           textureInfo: "sand",
+           harvestType: "granule",
+           soundType: {
+             break: "sand",
+             place: "sand"
+           }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L277` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L710) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L277)

```diff
-         "Wood Axe": {
+         Clay: {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L279-L287` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L712) · [Before (L279-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L279-L287)

```diff
-             translationKey: "item:woodAxe"
-           },
-           type: "Tool",
-           textureInfo: "wooden_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 20,
-           description: {
-             translationKey: "item:axeDescription"
+             translationKey: "item:clay"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L289-L292` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L714-L716) · [Before (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L289-L292)

```diff
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 2,
-           level: 1
+           ttb: 720,
+           textureInfo: "clay",
+           harvestType: "granule"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L294` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L718) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L294)

```diff
-         "Stone Axe": {
+         Gravel: {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L296-L304` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L720) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L296-L304)

```diff
-             translationKey: "item:stoneAxe"
-           },
-           type: "Tool",
-           textureInfo: "stone_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 24,
-           description: {
-             translationKey: "item:axeDescription"
+             translationKey: "item:gravel"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L306-L309` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L722-L724) · [Before (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L306-L309)

```diff
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 3.5,
-           level: 2
+           ttb: 720,
+           textureInfo: "gravel",
+           harvestType: "granule"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L311` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L726) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L311)

```diff
-         "Iron Axe": {
+         Snow: {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L313` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L728) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L313)

```diff
-             translationKey: "item:ironAxe"
+             translationKey: "item:snow"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L315-L326` → after: `L730-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L730-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L730-L736) · [Before (L315-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L315-L326)

```diff
-           type: "Tool",
-           textureInfo: "iron_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 31,
-           description: {
-             translationKey: "item:axeDescription"
-           },
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 6,
-           level: 3
+           ttb: 600,
+           textureInfo: "snow",
+           harvestType: "granule",
+           soundType: {
+             break: "snow",
+             place: "snow"
+           }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L328` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L738) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L328)

```diff
-         "Gold Axe": {
+         "Maple Log": {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L330` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L740) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L330)

```diff
-             translationKey: "item:goldAxe"
+             translationKey: "item:mapleLog"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L332-L343` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L742-L744) · [Before (L332-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L332-L343)

```diff
-           type: "Tool",
-           textureInfo: "golden_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 33,
-           description: {
-             translationKey: "item:axeDescription"
-           },
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 7,
-           level: 4
+           ttb: 2400,
+           textureInfo: "log_maple",
+           harvestType: "wood"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L345` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L746) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L345)

```diff
-         "Diamond Axe": {
+         "Pine Log": {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L347-L355` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L748) · [Before (L347-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L347-L355)

```diff
-             translationKey: "item:diamondAxe"
-           },
-           type: "Tool",
-           textureInfo: "diamond_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 36,
-           description: {
-             translationKey: "item:axeDescription"
+             translationKey: "item:pineLog"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L357-L360` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L750-L752) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L357-L360)

```diff
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 8,
-           level: 5
+           ttb: 2400,
+           textureInfo: "log_pine",
+           harvestType: "wood"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L362` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L754) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L362)

```diff
-         "Moonstone Axe": {
+         "Plum Log": {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L364-L388` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L756) · [Before (L364-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L364-L388)

```diff
-             translationKey: "item:moonstoneAxe"
-           },
-           type: "Tool",
-           textureInfo: "moonstone_axe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 36,
-           description: {
-             translationKey: "item:moonstoneAxeDescription"
-           },
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 9,
-           level: 5,
-           lumberjackHeight: 6
-         },
- ... (9 more removed lines; see GitHub link above)
+             translationKey: "item:plumLog"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L390-L393` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L758-L760) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L390-L393)

```diff
-           stackable: !1,
-           harvests: "wood",
-           multiplier: 6,
-           level: 3
+           ttb: 2400,
+           textureInfo: "log_plum",
+           harvestType: "wood"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L395` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L762) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L395)

```diff
-         "Wood Spade": {
+         "Cedar Log": {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L397-L405` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L764) · [Before (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L397-L405)

```diff
-             translationKey: "item:woodSpade"
-           },
-           type: "Tool",
-           textureInfo: "wooden_shovel",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 15,
-           description: {
-             translationKey: "item:spadeDescription"
+             translationKey: "item:cedarLog"
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L407-L410` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L766-L768) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L407-L410)

```diff
-           stackable: !1,
-           harvests: "granule",
-           multiplier: 2,
-           level: 1
+           ttb: 2400,
+           textureInfo: "log_cedar",
+           harvestType: "wood"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L412` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L770) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L412)

```diff
-         "Stone Spade": {
+         "Aspen Log": {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L414-L422` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L772) · [Before (L414-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L414-L422)

```diff
-             translationKey: "item:stoneSpade"
-           },
-           type: "Tool",
-           textureInfo: "stone_shovel",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 19,
-           description: {
-             translationKey: "item:spadeDescription"
+             translationKey: "item:aspenLog"
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L424-L427` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L774-L776) · [Before (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L424-L427)

```diff
-           stackable: !1,
-           harvests: "granule",
-           multiplier: 3.5,
-           level: 2
+           ttb: 2400,
+           textureInfo: "log_aspen",
+           harvestType: "wood"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L429` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L778) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L429)

```diff
-         "Iron Spade": {
+         "Jungle Log": {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L431-L439` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L780) · [Before (L431-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L431-L439)

```diff
-             translationKey: "item:ironSpade"
-           },
-           type: "Tool",
-           textureInfo: "iron_shovel",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 24,
-           description: {
-             translationKey: "item:spadeDescription"
+             translationKey: "item:jungleLog"
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L441-L444` → after: `L782-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L782-L784) · [Before (L441-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L441-L444)

```diff
-           stackable: !1,
-           harvests: "granule",
-           multiplier: 6,
-           level: 3
+           ttb: 2400,
+           textureInfo: "log_jungle",
+           harvestType: "wood"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L446` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L786) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L446)

```diff
-         "Gold Spade": {
+         "Maple Wood Planks": {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L448` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L788) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L448)

```diff
-             translationKey: "item:goldSpade"
+             translationKey: "item:mapleWoodPlanks"
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L450-L461` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L790-L792) · [Before (L450-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L450-L461)

```diff
-           type: "Tool",
-           textureInfo: "golden_shovel",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 26,
-           description: {
-             translationKey: "item:spadeDescription"
-           },
-           stackable: !1,
-           harvests: "granule",
-           multiplier: 7,
-           level: 4
+           ttb: 1800,
+           textureInfo: "planks_maple",
+           harvestType: "wood"
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L463` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L794) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L463)

```diff
-         "Diamond Spade": {
+         "Aspen Wood Planks": {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L465-L473` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L796) · [Before (L465-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L465-L473)

```diff
-             translationKey: "item:diamondSpade"
-           },
-           type: "Tool",
-           textureInfo: "diamond_shovel",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 28,
-           description: {
-             translationKey: "item:spadeDescription"
+             translationKey: "item:aspenWoodPlanks"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L475-L478` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L798-L800) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L475-L478)

```diff
-           stackable: !1,
-           harvests: "granule",
-           multiplier: 8,
-           level: 5
+           ttb: 1800,
+           textureInfo: "planks_aspen",
+           harvestType: "wood"
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L480` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L802) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L480)

```diff
-         "Wood Sword": {
+         "Plum Wood Planks": {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L482-L490` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L804) · [Before (L482-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L482-L490)

```diff
-             translationKey: "item:woodSword"
-           },
-           type: "Tool",
-           textureInfo: "wooden_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 22,
-           description: {
-             translationKey: "item:swordDescription"
+             translationKey: "item:plumWoodPlanks"
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L492-L495` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L806-L808) · [Before (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L492-L495)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 1
+           ttb: 1800,
+           textureInfo: "planks_plum",
+           harvestType: "wood"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L497` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L810) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L497)

```diff
-         "Stone Sword": {
+         "Jungle Wood Planks": {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L499` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L812) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L499)

```diff
-             translationKey: "item:stoneSword"
+             translationKey: "item:jungleWoodPlanks"
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L501-L512` → after: `L814-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L814-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L814-L816) · [Before (L501-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L501-L512)

```diff
-           type: "Tool",
-           textureInfo: "stone_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 27,
-           description: {
-             translationKey: "item:swordDescription"
-           },
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 2
+           ttb: 1800,
+           textureInfo: "planks_jungle",
+           harvestType: "wood"
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L514` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L818) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L514)

```diff
-         "Iron Sword": {
+         "Pine Wood Planks": {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L516-L524` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L820) · [Before (L516-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L516-L524)

```diff
-             translationKey: "item:ironSword"
-           },
-           type: "Tool",
-           textureInfo: "iron_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 34,
-           description: {
-             translationKey: "item:swordDescription"
+             translationKey: "item:pineWoodPlanks"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L526-L529` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L822-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L822-L824) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L526-L529)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 3
+           ttb: 1800,
+           textureInfo: "planks_pine",
+           harvestType: "wood"
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L531` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L826) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L531)

```diff
-         "Gold Sword": {
+         "Cedar Wood Planks": {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L533` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L828) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L533)

```diff
-             translationKey: "item:goldSword"
+             translationKey: "item:cedarWoodPlanks"
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L535-L546` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L830-L832) · [Before (L535-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L535-L546)

```diff
-           type: "Tool",
-           textureInfo: "golden_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 37,
-           description: {
-             translationKey: "item:swordDescription"
-           },
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 4
+           ttb: 1800,
+           textureInfo: "planks_cedar",
+           harvestType: "wood"
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L548` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L834) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L548)

```diff
-         "Diamond Sword": {
+         "Barkless Maple Log": {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L550-L558` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L836) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L550-L558)

```diff
-             translationKey: "item:diamondSword"
-           },
-           type: "Tool",
-           textureInfo: "diamond_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 40,
-           description: {
-             translationKey: "item:swordDescription"
+             translationKey: "item:barklessMapleLog"
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L560-L563` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L838-L840) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L560-L563)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
+           ttb: 2e3,
+           textureInfo: "stripped_maple_log",
+           harvestType: "wood"
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L565` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L842) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L565)

```diff
-         "Knight Sword": {
+         "Barkless Aspen Log": {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L567` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L844) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L567)

```diff
-             translationKey: "item:knightSword"
+             translationKey: "item:barklessAspenLog"
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L569-L581` → after: `L846-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L846-L848) · [Before (L569-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L569-L581)

```diff
-           type: "Tool",
-           textureInfo: "knight_sword",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 43,
-           knockbackHorizontalScalar: 1.7,
-           description: {
-             translationKey: "item:knightSwordDescription"
-           },
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
+           ttb: 2e3,
+           textureInfo: "stripped_aspen_log",
+           harvestType: "wood"
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L583` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L850) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L583)

```diff
-         "Wood Hoe": {
+         "Barkless Plum Log": {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L585-L593` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L852) · [Before (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L585-L593)

```diff
-             translationKey: "item:woodHoe"
-           },
-           type: "Tool",
-           textureInfo: "wooden_hoe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 15,
-           description: {
-             translationKey: "item:hoeDescription"
+             translationKey: "item:barklessPlumLog"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L595-L598` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L854-L856) · [Before (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L595-L598)

```diff
-           stackable: !1,
-           harvests: "cuttable",
-           multiplier: 2,
-           level: 1
+           ttb: 2e3,
+           textureInfo: "stripped_plum_log",
+           harvestType: "wood"
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L600` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L858) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L600)

```diff
-         "Stone Hoe": {
+         "Barkless Jungle Log": {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L602-L610` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L860) · [Before (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L602-L610)

```diff
-             translationKey: "item:stoneHoe"
-           },
-           type: "Tool",
-           textureInfo: "stone_hoe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 19,
-           description: {
-             translationKey: "item:hoeDescription"
+             translationKey: "item:barklessJungleLog"
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L612-L615` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L862-L864) · [Before (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L612-L615)

```diff
-           stackable: !1,
-           harvests: "cuttable",
-           multiplier: 2.5,
-           level: 2
+           ttb: 2e3,
+           textureInfo: "stripped_jungle_log",
+           harvestType: "wood"
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L617` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L866) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L617)

```diff
-         "Iron Hoe": {
+         "Barkless Pine Log": {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L619` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L868) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L619)

```diff
-             translationKey: "item:ironHoe"
+             translationKey: "item:barklessPineLog"
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L621-L632` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L870-L872) · [Before (L621-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L621-L632)

```diff
-           type: "Tool",
-           textureInfo: "iron_hoe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 24,
-           description: {
-             translationKey: "item:hoeDescription"
-           },
-           stackable: !1,
-           harvests: "cuttable",
-           multiplier: 3.25,
-           level: 3
+           ttb: 2e3,
+           textureInfo: "stripped_pine_log",
+           harvestType: "wood"
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L634` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L874) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L634)

```diff
-         "Gold Hoe": {
+         "Barkless Cedar Log": {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L636-L644` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L876) · [Before (L636-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L636-L644)

```diff
-             translationKey: "item:goldHoe"
-           },
-           type: "Tool",
-           textureInfo: "golden_hoe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 26,
-           description: {
-             translationKey: "item:hoeDescription"
+             translationKey: "item:barklessCedarLog"
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L646-L649` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L878-L880) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L646-L649)

```diff
-           stackable: !1,
-           harvests: "cuttable",
-           multiplier: 3.75,
-           level: 4
+           ttb: 2e3,
+           textureInfo: "stripped_cedar_log",
+           harvestType: "wood"
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L651` → after: `L882-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L882-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L882-L887) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L651)

```diff
-         "Diamond Hoe": {
+         free_placeholder2: {
+           ttb: 1800,
+           textureInfo: "messy_stone",
+           harvestType: "rock"
+         },
+         Stone: {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L653-L661` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L889) · [Before (L653-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L653-L661)

```diff
-             translationKey: "item:diamondHoe"
-           },
-           type: "Tool",
-           textureInfo: "diamond_hoe",
-           weight: 1,
-           heldItemScale: 1,
-           damage: 28,
-           description: {
-             translationKey: "item:hoeDescription"
+             translationKey: "item:stone"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L663-L666` → after: `L891-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L891-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L891-L898) · [Before (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L663-L666)

```diff
-           stackable: !1,
-           harvests: "cuttable",
-           multiplier: 4.25,
-           level: 5
+           ttb: 1800,
+           textureInfo: "stone",
+           harvestType: "rock",
+           drops: "Messy Stone",
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Stone"
+           }
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L668` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L900) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L668)

```diff
-         Flashlight: {
+         "Messy Stone": {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L670-L673` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L902) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L670-L673)

```diff
-             translationKey: "item:flashlight"
-           },
-           description: {
-             translationKey: "item:flashlightDescription"
+             translationKey: "item:messyStone"
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L675-L684` → after: `L904-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L904-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L904-L906) · [Before (L675-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L675-L684)

```diff
-           type: "Item",
-           textureInfo: "flashlight",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           Ip: [15, 15, 15],
-           spotlightRange: 20,
-           spotlightConeAngle: 60,
-           firstPersonHeldRotationOffset: [-.34, -.014, .081],
-           thirdPersonHeldRotationOffset: [Math.PI / 2, 0, 0]
+           ttb: 1800,
+           textureInfo: "messy_stone",
+           harvestType: "rock"
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L686` → after: `L908-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L908-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L908-L913) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L686)

```diff
-         "Mining Helmet": {
+         free_placeholder: {
+           ttb: 1800,
+           textureInfo: "messy_stone",
+           harvestType: "rock"
+         },
+         "Smooth Stone": {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L688-L691` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L915) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L688-L691)

```diff
-             translationKey: "item:miningHelmet"
-           },
-           description: {
-             translationKey: "item:miningHelmetDescription"
+             translationKey: "item:smoothStone"
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L693-L701` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L917-L919) · [Before (L693-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L693-L701)

```diff
-           type: "Armour",
-           textureInfo: "mining_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07,
-           Ip: [15, 14, 11],
-           spotlightRange: 12,
-           spotlightConeAngle: 90
+           ttb: 1800,
+           textureInfo: "smooth_stone",
+           harvestType: "rock"
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L703` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L921) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L703)

```diff
-         "Wood Helmet": {
+         Diorite: {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L705` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L923) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L705)

```diff
-             translationKey: "item:woodHelmet"
+             translationKey: "item:diorite"
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L707-L712` → after: `L925-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L925-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L925-L927) · [Before (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L707-L712)

```diff
-           type: "Armour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 1800,
+           textureInfo: "stone_diorite",
+           harvestType: "rock"
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L714` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L929) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L714)

```diff
-         "Iron Helmet": {
+         "Smooth Diorite": {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L716` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L931) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L716)

```diff
-             translationKey: "item:ironHelmet"
+             translationKey: "item:smoothDiorite"
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L718-L723` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L933-L935) · [Before (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L718-L723)

```diff
-           type: "Armour",
-           textureInfo: "iron_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .09
+           ttb: 1800,
+           textureInfo: "stone_diorite_smooth",
+           harvestType: "rock"
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L725` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L937) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L725)

```diff
-         "Gold Helmet": {
+         Andesite: {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L727` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L939) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L727)

```diff
-             translationKey: "item:goldHelmet"
+             translationKey: "item:andesite"
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L729-L734` → after: `L941-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L941-L943) · [Before (L729-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L729-L734)

```diff
-           type: "Armour",
-           textureInfo: "golden_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .11
+           ttb: 1800,
+           textureInfo: "stone_andesite",
+           harvestType: "rock"
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L736` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L945) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L736)

```diff
-         "Diamond Helmet": {
+         "Smooth Andesite": {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L738` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L947) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L738)

```diff
-             translationKey: "item:diamondHelmet"
+             translationKey: "item:smoothAndesite"
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L740-L745` → after: `L949-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L949-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L949-L951) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L740-L745)

```diff
-           type: "Armour",
-           textureInfo: "diamond_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 1800,
+           textureInfo: "stone_andesite_smooth",
+           harvestType: "rock"
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L747` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L953) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L747)

```diff
-         "Wood Chestplate": {
+         Granite: {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L749` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L955) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L749)

```diff
-             translationKey: "item:woodChestplate"
+             translationKey: "item:granite"
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L751-L756` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L957-L959) · [Before (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L751-L756)

```diff
-           type: "Armour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 1800,
+           textureInfo: "stone_granite",
+           harvestType: "rock"
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L758` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L961) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L758)

```diff
-         "Iron Chestplate": {
+         "Smooth Granite": {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L760` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L963) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L760)

```diff
-             translationKey: "item:ironChestplate"
+             translationKey: "item:smoothGranite"
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L762-L767` → after: `L965-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L965-L967) · [Before (L762-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L762-L767)

```diff
-           type: "Armour",
-           textureInfo: "iron_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .18
+           ttb: 1800,
+           textureInfo: "stone_granite_smooth",
+           harvestType: "rock"
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L769` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L969) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L769)

```diff
-         "Gold Chestplate": {
+         Sandstone: {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L771` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L971) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L771)

```diff
-             translationKey: "item:goldChestplate"
+             translationKey: "item:sandstone"
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L773-L778` → after: `L973-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L973-L975) · [Before (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L773-L778)

```diff
-           type: "Armour",
-           textureInfo: "golden_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .21
+           ttb: 960,
+           textureInfo: "sandstone_normal",
+           harvestType: "rock"
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L780` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L977) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L780)

```diff
-         "Diamond Chestplate": {
+         Yellowstone: {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L782` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L979) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L782)

```diff
-             translationKey: "item:diamondChestplate"
+             translationKey: "item:yellowstone"
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L784-L789` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L981-L983) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L784-L789)

```diff
-           type: "Armour",
-           textureInfo: "diamond_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .24
+           ttb: 3600,
+           textureInfo: "end_stone",
+           harvestType: "rock"
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L791` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L985) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L791)

```diff
-         "Fur Chestplate": {
+         "Coal Ore": {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L793` → after: `L987-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L987-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L987-L998) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L793)

```diff
-             translationKey: "item:furChestplate"
+             translationKey: "item:coalOre"
+           },
+           ttb: 3e3,
+           textureInfo: "coal_ore",
+           harvestType: "rock",
+           drops: "Coal",
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Coal Ore"
+           },
+           specialToolBonusDrops: {
+             "Golem Pickaxe": KU.j
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L800` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1001) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L800)

```diff
-             translationKey: "item:furChestplateDescription"
+             translationKey: "item:coalOreDescription"
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L802-L804` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1003) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L802-L804)

```diff
-           stackable: !1,
-           armourReduction: .22,
-           knockbackReduction: 1
+           onMinedAura: 5
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L806` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1005) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L806)

```diff
-         "Wood Leggings": {
+         "Iron Ore": {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L808` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1007) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L808)

```diff
-             translationKey: "item:woodLeggings"
+             translationKey: "item:ironOre"
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L810-L819` → after: `L1009-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1009-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1009-L1015) · [Before (L810-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L810-L819)

```diff
-           type: "Armour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
-         },
-         "Iron Leggings": {
-           displayName: {
-             translationKey: "item:ironLeggings"
+           ttb: 3600,
+           textureInfo: "iron_ore",
+           harvestType: "rock",
+           drops: "Raw Iron",
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Iron Ore"
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L821-L830` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1017-L1018) · [Before (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L821-L830)

```diff
-           type: "Armour",
-           textureInfo: "iron_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .14
-         },
-         "Gold Leggings": {
-           displayName: {
-             translationKey: "item:goldLeggings"
+           specialToolBonusDrops: {
+             "Golem Pickaxe": KU.j
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L832-L837` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1020-L1021) · [Before (L832-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L832-L837)

```diff
-           type: "Armour",
-           textureInfo: "golden_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .16
+           harvestLevel: 2,
+           onMinedAura: 15
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L839` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1023) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L839)

```diff
-         "Diamond Leggings": {
+         "Gold Ore": {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L841` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1025) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L841)

```diff
-             translationKey: "item:diamondLeggings"
+             translationKey: "item:goldOre"
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L843-L852` → after: `L1027-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1027-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1027-L1033) · [Before (L843-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L843-L852)

```diff
-           type: "Armour",
-           textureInfo: "diamond_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .19
-         },
-         "Wood Boots": {
-           displayName: {
-             translationKey: "item:woodBoots"
+           ttb: 4200,
+           textureInfo: "gold_ore",
+           harvestType: "rock",
+           drops: "Raw Gold",
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Gold Ore"
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L854-L863` → after: `L1035-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1035-L1036) · [Before (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L854-L863)

```diff
-           type: "Armour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
-         },
-         "Iron Boots": {
-           displayName: {
-             translationKey: "item:ironBoots"
+           specialToolBonusDrops: {
+             "Golem Pickaxe": KU.j
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L865-L870` → after: `L1038-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1038-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1038-L1040) · [Before (L865-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L865-L870)

```diff
-           type: "Armour",
-           textureInfo: "iron_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           harvestLevel: 3,
+           onMinedAura: 30,
+           mx: [4, 4, 0]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L872` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1042) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L872)

```diff
-         "Gold Boots": {
+         "Lapis Lazuli Ore": {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L874` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1044) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L874)

```diff
-             translationKey: "item:goldBoots"
+             translationKey: "item:lapisLazuliOre"
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L876-L881` → after: `L1046-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1046-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1046-L1050) · [Before (L876-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L876-L881)

```diff
-           type: "Armour",
-           textureInfo: "golden_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .09
+           ttb: 4200,
+           textureInfo: "lapis_ore",
+           harvestType: "rock",
+           harvestLevel: 3,
+           mx: [0, 0, 2]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L883` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1052) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L883)

```diff
-         "Diamond Boots": {
+         "Emerald Ore": {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L885` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1054) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L885)

```diff
-             translationKey: "item:diamondBoots"
+             translationKey: "item:emeraldOre"
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L887-L892` → after: `L1056-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1056-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1056-L1060) · [Before (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L887-L892)

```diff
-           type: "Armour",
-           textureInfo: "diamond_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 4500,
+           textureInfo: "emerald_ore",
+           harvestType: "rock",
+           harvestLevel: 3,
+           mx: [1, 3, 1]
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L894` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1062) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L894)

```diff
-         "Spiked Boots": {
+         "Diamond Ore": {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L896` → after: `L1064-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1064-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1064-L1076) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L896)

```diff
-             translationKey: "item:spikedBoots"
+             translationKey: "item:diamondOre"
+           },
+           ttb: 5e3,
+           textureInfo: "diamond_ore",
+           harvestType: "rock",
+           harvestLevel: 3,
+           drops: "Diamond",
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Diamond Ore"
+           },
+           specialToolBonusDrops: {
+             "Golem Pickaxe": KU.j
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L903` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1079) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L903)

```diff
-             translationKey: "item:spikedBootsDescription"
+             translationKey: "item:diamondOreDescription"
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L905-L906` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1081-L1082) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L905-L906)

```diff
-           stackable: !1,
-           armourReduction: .09
+           onMinedAura: 40,
+           mx: [2, 5, 5]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L908` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1084) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L908)

```diff
-         "Wood Gauntlets": {
+         "Block of Coal": {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L910` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1086) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L910)

```diff
-             translationKey: "item:woodGauntlets"
+             translationKey: "item:blockOfCoal"
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L912-L917` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1088-L1090) · [Before (L912-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L912-L917)

```diff
-           type: "Armour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 4500,
+           textureInfo: "coal_block",
+           harvestType: "rock"
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L919` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1092) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L919)

```diff
-         "Iron Gauntlets": {
+         "Block of Iron": {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L921` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1094) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L921)

```diff
-             translationKey: "item:ironGauntlets"
+             translationKey: "item:blockOfIron"
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L923-L928` → after: `L1096-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1096-L1098) · [Before (L923-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L923-L928)

```diff
-           type: "Armour",
-           textureInfo: "iron_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .08
+           ttb: 5400,
+           textureInfo: "iron_block",
+           harvestType: "rock"
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L930` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1100) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L930)

```diff
-         "Gold Gauntlets": {
+         "Block of Gold": {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L932` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1102) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L932)

```diff
-             translationKey: "item:goldGauntlets"
+             translationKey: "item:blockOfGold"
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L934-L939` → after: `L1104-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1104-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1104-L1106) · [Before (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L934-L939)

```diff
-           type: "Armour",
-           textureInfo: "golden_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 6300,
+           textureInfo: "gold_block",
+           harvestType: "rock"
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L941` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1108) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L941)

```diff
-         "Diamond Gauntlets": {
+         "Block of Lapis Lazuli": {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L943` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1110) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L943)

```diff
-             translationKey: "item:diamondGauntlets"
+             translationKey: "item:blockOfLapisLazuli"
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L945-L950` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1112-L1114) · [Before (L945-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L945-L950)

```diff
-           type: "Armour",
-           textureInfo: "diamond_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .11
+           ttb: 6300,
+           textureInfo: "lapis_block",
+           harvestType: "rock"
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L952` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1116) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L952)

```diff
-         "Military Helmet": {
+         "Block of Emerald": {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L954` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1118) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L954)

```diff
-             translationKey: "item:militaryHelmet"
+             translationKey: "item:blockOfEmerald"
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L956-L961` → after: `L1120-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1120-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1120-L1122) · [Before (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L956-L961)

```diff
-           type: "Armour",
-           textureInfo: "military_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .11
+           ttb: 6750,
+           textureInfo: "emerald_block",
+           harvestType: "rock"
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L963` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1124) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L963)

```diff
-         "Military Chestplate": {
+         "White Wool": {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L965` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1126) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L965)

```diff
-             translationKey: "item:militaryChestplate"
+             translationKey: "item:whiteWool"
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L967-L972` → after: `L1128-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1128-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1128-L1134) · [Before (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L967-L972)

```diff
-           type: "Armour",
-           textureInfo: "military_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .21
+           ttb: 960,
+           textureInfo: "wool_colored_white",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L974` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1136) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L974)

```diff
-         "Military Gauntlets": {
+         "Orange Wool": {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L976` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1138) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L976)

```diff
-             translationKey: "item:militaryGauntlets"
+             translationKey: "item:orangeWool"
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L978-L983` → after: `L1140-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1140-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1140-L1146) · [Before (L978-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L978-L983)

```diff
-           type: "Armour",
-           textureInfo: "military_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 960,
+           textureInfo: "wool_colored_orange",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L985` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1148) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L985)

```diff
-         "Military Leggings": {
+         "Magenta Wool": {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L987` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1150) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L987)

```diff
-             translationKey: "item:militaryLeggings"
+             translationKey: "item:magentaWool"
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L989-L994` → after: `L1152-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1152-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1152-L1158) · [Before (L989-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L989-L994)

```diff
-           type: "Armour",
-           textureInfo: "military_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .16
+           ttb: 960,
+           textureInfo: "wool_colored_magenta",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L996` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1160) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L996)

```diff
-         "Military Boots": {
+         "Light Blue Wool": {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L998` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1162) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L998)

```diff
-             translationKey: "item:militaryBoots"
+             translationKey: "item:lightBlueWool"
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1000-L1005` → after: `L1164-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1164-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1164-L1170) · [Before (L1000-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1000-L1005)

```diff
-           type: "Armour",
-           textureInfo: "military_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .09
+           ttb: 960,
+           textureInfo: "wool_colored_light_blue",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1007` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1172) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1007)

```diff
-         "White Wood Helmet": {
+         "Yellow Wool": {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1009` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1174) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1009)

```diff
-             translationKey: "item:whiteWoodHelmet"
+             translationKey: "item:yellowWool"
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1011-L1016` → after: `L1176-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1176-L1182) · [Before (L1011-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1011-L1016)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 960,
+           textureInfo: "wool_colored_yellow",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1018` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1184) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1018)

```diff
-         "White Wood Chestplate": {
+         "Lime Wool": {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1020` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1186) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1020)

```diff
-             translationKey: "item:whiteWoodChestplate"
+             translationKey: "item:limeWool"
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1022-L1027` → after: `L1188-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1188-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1188-L1194) · [Before (L1022-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1022-L1027)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 960,
+           textureInfo: "wool_colored_lime",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1029` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1196) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1029)

```diff
-         "White Wood Leggings": {
+         "Pink Wool": {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1031` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1198) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1031)

```diff
-             translationKey: "item:whiteWoodLeggings"
+             translationKey: "item:pinkWool"
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1033-L1038` → after: `L1200-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1200-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1200-L1206) · [Before (L1033-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1033-L1038)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 960,
+           textureInfo: "wool_colored_pink",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1040` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1208) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1040)

```diff
-         "White Wood Boots": {
+         "Gray Wool": {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1042` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1210) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1042)

```diff
-             translationKey: "item:whiteWoodBoots"
+             translationKey: "item:grayWool"
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1044-L1049` → after: `L1212-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1212-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1212-L1218) · [Before (L1044-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1044-L1049)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 960,
+           textureInfo: "wool_colored_gray",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1051` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1220) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1051)

```diff
-         "White Wood Gauntlets": {
+         "Light Gray Wool": {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1053` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1222) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1053)

```diff
-             translationKey: "item:whiteWoodGauntlets"
+             translationKey: "item:lightGrayWool"
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1055-L1060` → after: `L1224-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1224-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1224-L1230) · [Before (L1055-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1055-L1060)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 960,
+           textureInfo: "wool_colored_light_grey",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1062` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1232) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1062)

```diff
-         "Orange Wood Helmet": {
+         "Cyan Wool": {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1064` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1234) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1064)

```diff
-             translationKey: "item:orangeWoodHelmet"
+             translationKey: "item:cyanWool"
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1066-L1071` → after: `L1236-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1236-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1236-L1242) · [Before (L1066-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1066-L1071)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 960,
+           textureInfo: "wool_colored_cyan",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1073` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1244) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1073)

```diff
-         "Orange Wood Chestplate": {
+         "Purple Wool": {
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1075` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1246) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1075)

```diff
-             translationKey: "item:orangeWoodChestplate"
+             translationKey: "item:purpleWool"
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1077-L1082` → after: `L1248-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1248-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1248-L1254) · [Before (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1077-L1082)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 960,
+           textureInfo: "wool_colored_purple",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1084` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1256) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1084)

```diff
-         "Orange Wood Leggings": {
+         "Blue Wool": {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1086` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1258) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1086)

```diff
-             translationKey: "item:orangeWoodLeggings"
+             translationKey: "item:blueWool"
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1088-L1093` → after: `L1260-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1260-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1260-L1266) · [Before (L1088-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1088-L1093)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 960,
+           textureInfo: "wool_colored_blue",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1095` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1268) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1095)

```diff
-         "Orange Wood Boots": {
+         "Brown Wool": {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1097` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1270) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1097)

```diff
-             translationKey: "item:orangeWoodBoots"
+             translationKey: "item:brownWool"
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1099-L1104` → after: `L1272-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1272-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1272-L1278) · [Before (L1099-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1099-L1104)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 960,
+           textureInfo: "wool_colored_brown",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1106` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1280) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1106)

```diff
-         "Orange Wood Gauntlets": {
+         "Green Wool": {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1108` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1282) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1108)

```diff
-             translationKey: "item:orangeWoodGauntlets"
+             translationKey: "item:greenWool"
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1110-L1115` → after: `L1284-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1284-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1284-L1290) · [Before (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1110-L1115)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 960,
+           textureInfo: "wool_colored_green",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1117` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1292) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1117)

```diff
-         "Magenta Wood Helmet": {
+         "Red Wool": {
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1119` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1294) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1119)

```diff
-             translationKey: "item:magentaWoodHelmet"
+             translationKey: "item:redWool"
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1121-L1126` → after: `L1296-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1296-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1296-L1302) · [Before (L1121-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1121-L1126)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 960,
+           textureInfo: "wool_colored_red",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1128` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1304) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1128)

```diff
-         "Magenta Wood Chestplate": {
+         "Black Wool": {
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1130` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1306) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1130)

```diff
-             translationKey: "item:magentaWoodChestplate"
+             translationKey: "item:blackWool"
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1132-L1137` → after: `L1308-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1308-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1308-L1314) · [Before (L1132-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1132-L1137)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 960,
+           textureInfo: "wool_colored_black",
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1139` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1316) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1139)

```diff
-         "Magenta Wood Leggings": {
+         "Baked Clay": {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1141` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1318) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1141)

```diff
-             translationKey: "item:magentaWoodLeggings"
+             translationKey: "item:bakedClay"
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1143-L1148` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1320-L1322) · [Before (L1143-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1143-L1148)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 1500,
+           textureInfo: "hardened_clay",
+           harvestType: "rock"
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1150` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1324) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1150)

```diff
-         "Magenta Wood Boots": {
+         "White Baked Clay": {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1152` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1326) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1152)

```diff
-             translationKey: "item:magentaWoodBoots"
+             translationKey: "item:whiteBakedClay"
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1154-L1159` → after: `L1328-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1328-L1330) · [Before (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1154-L1159)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_white",
+           harvestType: "rock"
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1161` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1332) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1161)

```diff
-         "Magenta Wood Gauntlets": {
+         "Orange Baked Clay": {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1163` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1334) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1163)

```diff
-             translationKey: "item:magentaWoodGauntlets"
+             translationKey: "item:orangeBakedClay"
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1165-L1170` → after: `L1336-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1336-L1338) · [Before (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1165-L1170)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_orange",
+           harvestType: "rock"
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1172` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1340) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1172)

```diff
-         "Light Blue Wood Helmet": {
+         "Magenta Baked Clay": {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1174` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1342) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1174)

```diff
-             translationKey: "item:lightBlueWoodHelmet"
+             translationKey: "item:magentaBakedClay"
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1176-L1181` → after: `L1344-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1344-L1346) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1176-L1181)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_magenta",
+           harvestType: "rock"
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1183` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1348) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1183)

```diff
-         "Light Blue Wood Chestplate": {
+         "Light Blue Baked Clay": {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1185` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1350) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1185)

```diff
-             translationKey: "item:lightBlueWoodChestplate"
+             translationKey: "item:lightBlueBakedClay"
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1187-L1192` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1352-L1354) · [Before (L1187-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1187-L1192)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_light_blue",
+           harvestType: "rock"
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1194` → after: `L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1356) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1194)

```diff
-         "Light Blue Wood Leggings": {
+         "Yellow Baked Clay": {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1196` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1358) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1196)

```diff
-             translationKey: "item:lightBlueWoodLeggings"
+             translationKey: "item:yellowBakedClay"
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1198-L1203` → after: `L1360-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1360-L1362) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1198-L1203)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_yellow",
+           harvestType: "rock"
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1205` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1364) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1205)

```diff
-         "Light Blue Wood Boots": {
+         "Lime Baked Clay": {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1207` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1366) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1207)

```diff
-             translationKey: "item:lightBlueWoodBoots"
+             translationKey: "item:limeBakedClay"
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1209-L1214` → after: `L1368-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1368-L1370) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1209-L1214)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_lime",
+           harvestType: "rock"
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1216` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1372) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1216)

```diff
-         "Light Blue Wood Gauntlets": {
+         "Pink Baked Clay": {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1218` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1374) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1218)

```diff
-             translationKey: "item:lightBlueWoodGauntlets"
+             translationKey: "item:pinkBakedClay"
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1220-L1225` → after: `L1376-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1376-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1376-L1378) · [Before (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1220-L1225)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_pink",
+           harvestType: "rock"
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1227` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1380) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1227)

```diff
-         "Yellow Wood Helmet": {
+         "Gray Baked Clay": {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1229` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1382) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1229)

```diff
-             translationKey: "item:yellowWoodHelmet"
+             translationKey: "item:grayBakedClay"
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1231-L1236` → after: `L1384-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1384-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1384-L1386) · [Before (L1231-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1231-L1236)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_gray",
+           harvestType: "rock"
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1238` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1388) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1238)

```diff
-         "Yellow Wood Chestplate": {
+         "Light Gray Baked Clay": {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1240` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1390) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1240)

```diff
-             translationKey: "item:yellowWoodChestplate"
+             translationKey: "item:lightGrayBakedClay"
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1242-L1247` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1392-L1394) · [Before (L1242-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1242-L1247)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_silver",
+           harvestType: "rock"
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1249` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1396) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1249)

```diff
-         "Yellow Wood Leggings": {
+         "Cyan Baked Clay": {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1251` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1398) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1251)

```diff
-             translationKey: "item:yellowWoodLeggings"
+             translationKey: "item:cyanBakedClay"
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1253-L1258` → after: `L1400-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1400-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1400-L1402) · [Before (L1253-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1253-L1258)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_cyan",
+           harvestType: "rock"
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1260` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1404) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1260)

```diff
-         "Yellow Wood Boots": {
+         "Purple Baked Clay": {
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1262` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1406) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1262)

```diff
-             translationKey: "item:yellowWoodBoots"
+             translationKey: "item:purpleBakedClay"
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1264-L1269` → after: `L1408-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1408-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1408-L1410) · [Before (L1264-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1264-L1269)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_purple",
+           harvestType: "rock"
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1271` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1412) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1271)

```diff
-         "Yellow Wood Gauntlets": {
+         "Blue Baked Clay": {
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1273` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1414) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1273)

```diff
-             translationKey: "item:yellowWoodGauntlets"
+             translationKey: "item:blueBakedClay"
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1275-L1280` → after: `L1416-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1416-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1416-L1418) · [Before (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1275-L1280)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_blue",
+           harvestType: "rock"
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1282` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1420) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1282)

```diff
-         "Lime Wood Helmet": {
+         "Brown Baked Clay": {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1284` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1422) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1284)

```diff
-             translationKey: "item:limeWoodHelmet"
+             translationKey: "item:brownBakedClay"
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1286-L1291` → after: `L1424-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1424-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1424-L1426) · [Before (L1286-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1286-L1291)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_brown",
+           harvestType: "rock"
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1293` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1428) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1293)

```diff
-         "Lime Wood Chestplate": {
+         "Green Baked Clay": {
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1295` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1430) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1295)

```diff
-             translationKey: "item:limeWoodChestplate"
+             translationKey: "item:greenBakedClay"
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1297-L1302` → after: `L1432-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1432-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1432-L1434) · [Before (L1297-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1297-L1302)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_chestplate",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .13
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_green",
+           harvestType: "rock"
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1304` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1436) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1304)

```diff
-         "Lime Wood Leggings": {
+         "Red Baked Clay": {
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1306` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1438) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1306)

```diff
-             translationKey: "item:limeWoodLeggings"
+             translationKey: "item:redBakedClay"
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1308-L1313` → after: `L1440-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1440-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1440-L1442) · [Before (L1308-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1308-L1313)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_leggings",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .1
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_red",
+           harvestType: "rock"
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1315` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1444) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1315)

```diff
-         "Lime Wood Boots": {
+         "Black Baked Clay": {
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1317` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1446) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1317)

```diff
-             translationKey: "item:limeWoodBoots"
+             translationKey: "item:blackBakedClay"
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1319-L1324` → after: `L1448-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1448-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1448-L1450) · [Before (L1319-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1319-L1324)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_boots",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .05
+           ttb: 1500,
+           textureInfo: "hardened_clay_stained_black",
+           harvestType: "rock"
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1326` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1452) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1326)

```diff
-         "Lime Wood Gauntlets": {
+         "Gray Concrete": {
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1328` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1454) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1328)

```diff
-             translationKey: "item:limeWoodGauntlets"
+             translationKey: "item:grayConcrete"
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1330-L1335` → after: `L1456-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1456-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1456-L1458) · [Before (L1330-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1330-L1335)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_gauntlets",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .06
+           ttb: 2160,
+           textureInfo: "gray_concrete",
+           harvestType: "rock"
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1337` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1460) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1337)

```diff
-         "Pink Wood Helmet": {
+         "Light Gray Concrete": {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1339` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1462) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1339)

```diff
-             translationKey: "item:pinkWoodHelmet"
+             translationKey: "item:lightGrayConcrete"
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L1341-L1346` → after: `L1464-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L1464-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L1464-L1466) · [Before (L1341-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L1341-L1346)

```diff
-           type: "GrayscaleArmour",
-           textureInfo: "wood_helmet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           armourReduction: .07
+           ttb: 2160,
+           textureInfo: "light_gray_concrete",
+           harvestType: "rock"
```
