# Changed — Bundle Modifications Report (Part 027 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `27 / 79` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 3. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "helperFunctions",
-       Kr = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L17` → after: `L17-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L17-L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L17)

```diff
-   65640: (rr, Lr, tr) => {
+   56452: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "instancesVertex",
+       DU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67379: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L19` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L32) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => kr
+       greasedLineVertexShader: () => ZU
```

#### 6. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L21-L27` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L34-L41) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L21-L27)

```diff
-     var pr = tr(42634),
-       sr = tr(55509);
-     const Kr = "rgbdEncodePixelShader",
-       Cr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     pr.b.ShadersStoreWGSL[Kr] || (pr.b.ShadersStoreWGSL[Kr] = Cr);
-     const br = [sr.e];
-     for (const Sr of br) pr.b.IncludesShadersStoreWGSL[Sr.name] || (pr.b.IncludesShadersStoreWGSL[Sr.name] = Sr.shader);
+     var qU = yU(43243),
+       RU = yU(56356),
+       DU = yU(56452);
+     const VU = "greasedLineVertexShader",
+       kU = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     qU.c.ShadersStore[VU] || (qU.c.ShadersStore[VU] = kU);
+     const MU = [RU.b, DU.b];
+     for (const nU of MU) qU.c.IncludesShadersStore[nU.name] || (qU.c.IncludesShadersStore[nU.name] = nU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/678.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/678.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f)

#### 1. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L4)

```diff
-   55610: (rr, Lr, tr) => {
+   56486: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L6)

```diff
-       e: () => Cr
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L17)

```diff
-   55517: (rr, Lr, tr) => {
+   56378: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimationDeclaration",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L30)

```diff
-   55515: (rr, Lr, tr) => {
+   67036: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L32)

```diff
-       d: () => Cr
+       c: () => VU
```

#### 8. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "bonesDeclaration",
-       Kr = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "harmonicsFunctions",
+       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L43)

```diff
-   55606: (rr, Lr, tr) => {
+   67030: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L45)

```diff
-       d: () => Cr
+       e: () => VU
```

#### 11. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L47-L50)

```diff
-     var pr = tr(42634);
-     const sr = "bonesVertex",
-       Kr = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "pbrBRDFFunctions",
+       DU = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L56)

```diff
-   55643: (rr, Lr, tr) => {
+   67021: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L58)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 14. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L60-L63` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L60-L64) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L60-L63)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertex",
-       Kr = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     yU(56318), yU(56325);
+     const RU = "pbrUboDeclaration",
+       DU = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L69-L71` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L70-L72) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L69-L71)

```diff
-   55549: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   67012: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       pbrVertexShader: () => XU
```

#### 16. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L73-L76` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L74-L78) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L73-L76)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertexDeclaration",
-       Kr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56310);
+     const DU = "pbrVertexDeclaration",
+       VU = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
```

#### 17. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L80-L167` → after: `L82-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L82-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/678.js#L82-L122) · [Before (L80-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/678.js#L80-L167)

```diff
-     }
-   },
-   55651: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogVertex",
-       Kr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55558: (rr, Lr, tr) => {
- ... (72 more removed lines; see GitHub link above)
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(67021),
+       TU = yU(56336),
+       hU = yU(56367),
+       PU = yU(56342),
+       pU = yU(67030),
+       mU = yU(56349),
+       CU = yU(56353),
+       wU = yU(56356),
+       KU = yU(56358),
+       FU = yU(56376),
+       eU = yU(67036),
+       lU = yU(56378),
+       sU = yU(56386),
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/679.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/679.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72)

#### 1. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L4)

```diff
-   55634: (rr, Lr, tr) => {
+   56492: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L6)

```diff
-       d: () => Cr
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bumpVertex",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L17)

```diff
-   55542: (rr, Lr, tr) => {
+   56386: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L19)

```diff
-       c: () => Cr
+       b: () => VU
```

#### 6. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "bumpVertexDeclaration",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L30)

```diff
-   65853: (rr, Lr, tr) => {
+   56498: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L32)

```diff
-       b: () => Cr
+       d: () => VU
```

#### 9. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogVertex",
+       DU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L43)

```diff
-   65841: (rr, Lr, tr) => {
+   56394: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L45)

```diff
-       b: () => Cr
+       c: () => VU
```

#### 12. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L47-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L47-L50) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L47-L51)

```diff
-     var pr = tr(42634);
-     tr(55493), tr(55495);
-     const sr = "pbrUboDeclaration",
-       Kr = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogVertexDeclaration",
+       DU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 13. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L57` → after: `L56-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L56-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L56-L82) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L57)

```diff
-   65839: (rr, Lr, tr) => {
+   56429: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56504: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L59` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L84) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L59)

```diff
-       pbrVertexShaderWGSL: () => Xr
+       particlesVertexShader: () => PU
```

#### 15. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L61-L102` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/679.js#L86-L97) · [Before (L61-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/679.js#L61-L102)

```diff
-     var pr = tr(42634),
-       sr = tr(55493),
-       Kr = tr(55495),
-       Cr = tr(65841),
-       br = tr(55507),
-       kr = tr(55533),
-       Sr = tr(55509),
-       Rr = tr(65845),
-       Nr = tr(55515),
-       yr = tr(55517),
-       qr = tr(55523),
-       Br = tr(55527),
-       ar = tr(55538),
-       er = tr(65853),
-       Zr = tr(55542),
-       vr = tr(55549),
- ... (26 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56386),
+       DU = yU(56394),
+       VU = yU(56429),
+       kU = yU(56492),
+       MU = yU(56498),
+       ZU = yU(56504);
+     const nU = "particlesVertexShader",
+       TU = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     qU.c.ShadersStore[nU] || (qU.c.ShadersStore[nU] = TU);
+     const hU = [RU.b, DU.c, VU.e, kU.c, MU.d, ZU.d];
+     for (const pU of hU) qU.c.IncludesShadersStore[pU.name] || (qU.c.IncludesShadersStore[pU.name] = pU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/680.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/680.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79)

#### 1. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L4)

```diff
-   55643: (rr, Lr, tr) => {
+   56492: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L8)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 3. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L10-L11)

```diff
-       Kr = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L17)

```diff
-   55549: (rr, Lr, tr) => {
+   56386: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L21)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 6. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L23-L24)

```diff
-       Kr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L30)

```diff
-   55651: (rr, Lr, tr) => {
+   56498: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L32)

```diff
-       e: () => Cr
+       d: () => VU
```

#### 9. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L34)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 10. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L36-L37)

```diff
-       Kr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 11. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L43)

```diff
-   55558: (rr, Lr, tr) => {
+   56394: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L45)

```diff
-       b: () => Cr
+       c: () => VU
```

#### 13. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L47)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 14. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L49-L50)

```diff
-       Kr = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L56)

```diff
-   55575: (rr, Lr, tr) => {
+   56429: (UU, oU, yU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L58)

```diff
-       b: () => Cr
+       e: () => VU
```

#### 17. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L60)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 18. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L62-L63)

```diff
-       Kr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 19. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L69)

```diff
-   55663: (rr, Lr, tr) => {
+   56504: (UU, oU, yU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L71)

```diff
-       c: () => Cr
+       d: () => VU
```

#### 21. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L73)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 22. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L75-L76` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L75-L76) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L75-L76)

```diff
-       Kr = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 23. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L82)

```diff
-   65552: (rr, Lr, tr) => {
+   66836: (UU, oU, yU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L84)

```diff
-       particlesVertexShaderWGSL: () => qr
+       skyVertexShader: () => PU
```

#### 25. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L86-L97` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/680.js#L86-L97) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/680.js#L86-L97)

```diff
-     var pr = tr(42634),
-       sr = tr(55549),
-       Kr = tr(55558),
-       Cr = tr(55575),
-       br = tr(55643),
-       kr = tr(55651),
-       Sr = tr(55663);
-     const Rr = "particlesVertexShader",
-       Nr = "attribute position: vec3f;attribute color: vec4f;attribute angle: f32;attribute size: vec2f;\n#ifdef ANIMATESHEET\nattribute cellIndex: f32;\n#endif\n#ifndef BILLBOARD\nattribute direction: vec3f;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute direction: vec3f;\n#endif … [truncated]
-     pr.b.ShadersStoreWGSL[Rr] || (pr.b.ShadersStoreWGSL[Rr] = Nr);
-     const yr = [sr.b, Kr.b, Cr.b, br.c, kr.e, Sr.c];
-     for (const Br of yr) pr.b.IncludesShadersStoreWGSL[Br.name] || (pr.b.IncludesShadersStoreWGSL[Br.name] = Br.shader);
+     var qU = yU(43243),
+       RU = yU(56429),
+       DU = yU(56386),
+       VU = yU(56394),
+       kU = yU(56492),
+       MU = yU(56504),
+       ZU = yU(56498);
+     const nU = "skyVertexShader",
+       TU = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     qU.c.ShadersStore[nU] || (qU.c.ShadersStore[nU] = TU);
+     const hU = [RU.e, DU.b, VU.c, kU.c, MU.d, ZU.d];
+     for (const pU of hU) qU.c.IncludesShadersStore[pU.name] || (qU.c.IncludesShadersStore[pU.name] = pU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/681.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/681.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5)

#### 1. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L4)

```diff
-   55643: (rr, Lr, tr) => {
+   56619: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L6)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertex",
-       Kr = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L17)

```diff
-   55549: (rr, Lr, tr) => {
+   56597: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L19)

```diff
-       b: () => Cr
+       e: () => VU
```

#### 6. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L21-L24` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L21-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertexDeclaration",
-       Kr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     yU(56563);
+     const RU = "bumpFragmentFunctions",
+       DU = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L30)

```diff
-   55651: (rr, Lr, tr) => {
+   56591: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L32` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L33) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L32)

```diff
-       e: () => Cr
+       b: () => VU
```

#### 9. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L34-L37` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L35-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "fogVertex",
-       Kr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpFragmentMainFunctions",
+       DU = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L43)

```diff
-   55558: (rr, Lr, tr) => {
+   56548: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L45` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L45)

```diff
-       b: () => Cr
+       e: () => VU
```

#### 12. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L47-L50` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L48-L51) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L47-L50)

```diff
-     var pr = tr(42634);
-     const sr = "fogVertexDeclaration",
-       Kr = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clusteredLightingFunctions",
+       DU = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 13. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L56` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L57) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L56)

```diff
-   55575: (rr, Lr, tr) => {
+   56624: (UU, oU, yU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L60-L63` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L61-L64) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L60-L63)

```diff
-     var pr = tr(42634);
-     const sr = "logDepthDeclaration",
-       Kr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "decalFragment",
+       DU = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L69` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L70) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L69)

```diff
-   55663: (rr, Lr, tr) => {
+   56630: (UU, oU, yU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L71` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L72) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L71)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 17. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L73-L97` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/681.js#L74-L77) · [Before (L73-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/681.js#L73-L97)

```diff
-     var pr = tr(42634);
-     const sr = "logDepthVertex",
-       Kr = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65579: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       skyVertexShaderWGSL: () => qr
-     });
-     var pr = tr(42634),
-       sr = tr(55575),
-       Kr = tr(55549),
- ... (9 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lightFragment",
+       DU = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/682.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/682.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2)

#### 1. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L4)

```diff
-   55763: (rr, Lr, tr) => {
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L6)

```diff
-       c: () => Cr
+       b: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bumpFragment",
-       Kr = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L17)

```diff
-   55739: (rr, Lr, tr) => {
+   56605: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L21-L24) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L21-L25)

```diff
-     var pr = tr(42634);
-     tr(55708);
-     const sr = "bumpFragmentFunctions",
-       Kr = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L31)

```diff
-   55734: (rr, Lr, tr) => {
+   56641: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L33)

```diff
-       e: () => Cr
+       d: () => VU
```

#### 8. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L35-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L34-L37) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L35-L38)

```diff
-     var pr = tr(42634);
-     const sr = "bumpFragmentMainFunctions",
-       Kr = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L44)

```diff
-   55760: (rr, Lr, tr) => {
+   56608: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L46)

```diff
-       b: () => Cr
+       c: () => VU
```

#### 11. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L48-L51)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogFragmentDeclaration",
+       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L57-L59` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L56-L58) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L57-L59)

```diff
-   55748: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   57007: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       colorPixelShader: () => TU
```

#### 13. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L61-L227` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/682.js#L60-L69) · [Before (L61-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/682.js#L61-L227)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55672: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "objectIdFunctions",
-       Kr = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
- ... (151 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56605),
+       DU = yU(56608),
+       VU = yU(56616),
+       kU = yU(56641);
+     const MU = "colorPixelShader",
+       ZU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     qU.c.ShadersStore[MU] || (qU.c.ShadersStore[MU] = ZU);
+     const nU = [RU.e, DU.c, VU.b, kU.d];
+     for (const hU of nU) qU.c.IncludesShadersStore[hU.name] || (qU.c.IncludesShadersStore[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/683.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/683.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052)

#### 1. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L4)

```diff
-   55763: (rr, Lr, tr) => {
+   56801: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bumpFragment",
-       Kr = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 3. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L17)

```diff
-   55739: (rr, Lr, tr) => {
+   56709: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L21-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L21-L24) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L21-L25)

```diff
-     var pr = tr(42634);
-     tr(55708);
-     const sr = "bumpFragmentFunctions",
-       Kr = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 5. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L31)

```diff
-   55734: (rr, Lr, tr) => {
+   56665: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L33)

```diff
-       e: () => Cr
+       d: () => VU
```

#### 7. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L35-L38` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L34-L38) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L35-L38)

```diff
-     var pr = tr(42634);
-     const sr = "bumpFragmentMainFunctions",
-       Kr = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     yU(56656), yU(56663);
+     const RU = "defaultUboDeclaration",
+       DU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 8. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L44)

```diff
-   55770: (rr, Lr, tr) => {
+   56675: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L48-L51` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L48-L51) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L48-L51)

```diff
-     var pr = tr(42634);
-     const sr = "decalFragment",
-       Kr = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L57)

```diff
-   55779: (rr, Lr, tr) => {
+   56656: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L59)

```diff
-       d: () => Cr
+       c: () => VU
```

#### 12. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L61-L64` → after: `L61-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L61-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/683.js#L61-L120) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/683.js#L61-L64)

```diff
-     var pr = tr(42634);
-     const sr = "lightFragment",
-       Kr = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56650: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultVertexShaderWGSL: () => dU
+     });
+     var qU = yU(43243),
+       RU = yU(56656),
+       DU = yU(56663),
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/684.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/684.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe)

#### 1. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L4)

```diff
-   55760: (rr, Lr, tr) => {
+   56688: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L6)

```diff
-       b: () => Cr
+       d: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L17)

```diff
-   55748: (rr, Lr, tr) => {
+   56776: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "instancesVertex",
+       DU = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 6. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L30)

```diff
-   55789: (rr, Lr, tr) => {
+   56663: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L32)

```diff
-       c: () => Cr
+       d: () => VU
```

#### 8. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "meshUboDeclaration",
+       DU = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 9. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L43)

```diff
-   55751: (rr, Lr, tr) => {
+   56656: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L45)

```diff
-       d: () => Cr
+       c: () => VU
```

#### 11. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L47-L50)

```diff
-     var pr = tr(42634);
-     const sr = "fogFragmentDeclaration",
-       Kr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 12. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L56)

```diff
-   55819: (rr, Lr, tr) => {
+   67370: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L58)

```diff
-       colorPixelShaderWGSL: () => Nr
+       greasedLineVertexShaderWGSL: () => TU
```

#### 14. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L60-L69` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/684.js#L60-L69) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/684.js#L60-L69)

```diff
-     var pr = tr(42634),
-       sr = tr(55748),
-       Kr = tr(55751),
-       Cr = tr(55760),
-       br = tr(55789);
-     const kr = "colorPixelShader",
-       Sr = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     pr.b.ShadersStoreWGSL[kr] || (pr.b.ShadersStoreWGSL[kr] = Sr);
-     const Rr = [sr.c, Kr.d, Cr.b, br.c];
-     for (const yr of Rr) pr.b.IncludesShadersStoreWGSL[yr.name] || (pr.b.IncludesShadersStoreWGSL[yr.name] = yr.shader);
+     var qU = yU(43243),
+       RU = yU(56688),
+       DU = yU(56656),
+       VU = yU(56663),
+       kU = yU(56776);
+     const MU = "greasedLineVertexShader",
+       ZU = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
+     qU.c.ShadersStoreWGSL[MU] || (qU.c.ShadersStoreWGSL[MU] = ZU);
+     const nU = [RU.d, DU.c, VU.d, kU.c];
+     for (const hU of nU) qU.c.IncludesShadersStoreWGSL[hU.name] || (qU.c.IncludesShadersStoreWGSL[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/685.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/685.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d)

#### 1. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L4-L6` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/685.js#L4-L15) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/685.js#L4-L6)

```diff
-   55812: (rr, Lr, tr) => {
-     function pr(rr) {
-       return Math.floor(rr / 8)
+   56665: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     yU(56656), yU(56663);
+     const RU = "defaultUboDeclaration",
+       DU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 2. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L8-L10` → after: `L17-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/685.js#L17-L28) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/685.js#L8-L10)

```diff
- 
-     function sr(rr) {
-       return 1 << rr % 8
+   },
+   56675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 3. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L13` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/685.js#L33) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/685.js#L13)

```diff
-       OptimizeIndices: () => Cr
+       c: () => VU
```

#### 4. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L15-L30` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/685.js#L35-L41) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/685.js#L15-L30)

```diff
-     class Kr {
-       constructor(rr) {
-         this.size = rr, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(rr) {
-         if (rr >= this.size) throw new RangeError("Bit index out of range");
-         const Lr = pr(rr),
-           tr = sr(rr);
-         return 0 !== (this._byteArray[Lr] & tr)
-       }
-       set(rr, Lr) {
-         if (rr >= this.size) throw new RangeError("Bit index out of range");
-         const tr = pr(rr),
-           Kr = sr(rr);
-         Lr ? this._byteArray[tr] |= Kr : this._byteArray[tr] &= ~Kr
-       }
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 5. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L32-L63` → after: `L43-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L43-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/685.js#L43-L115) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/685.js#L32-L63)

```diff
- 
-     function Cr(rr) {
-       const Lr = [],
-         tr = rr.length / 3;
-       for (let Kr = 0; Kr < tr; Kr++) Lr.push([rr[3 * Kr], rr[3 * Kr + 1], rr[3 * Kr + 2]]);
-       const pr = new Map;
-       for (let Kr = 0; Kr < Lr.length; Kr++) {
-         const rr = Lr[Kr];
-         for (const Lr of rr) {
-           let rr = pr.get(Lr);
-           rr || pr.set(Lr, rr = []), rr.push(Kr)
-         }
-       }
-       const sr = new Kr(tr),
-         Cr = [],
-         br = rr => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   56833: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultPixelShaderWGSL: () => iU
+     });
+     var qU = yU(43243),
+       RU = yU(56656),
+       DU = yU(56663),
+       VU = yU(56665),
+       kU = yU(56838),
+       MU = yU(56840),
+       ZU = yU(56848),
+       nU = yU(56700),
+       TU = yU(56675),
+       hU = yU(56851),
+       PU = yU(56854),
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/686.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/686.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a)

#### 1. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L4-L11` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/686.js#L4-L41) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/686.js#L4-L11)

```diff
-   65508: (rr, Lr, tr) => {
-     var pr;
-     tr.r(Lr), tr.d(Lr, {
-         ShaderLanguage: () => pr
-       }),
-       function(rr) {
-         rr[rr.GLSL = 0] = "GLSL", rr[rr.WGSL = 1] = "WGSL"
-       }(pr || (pr = {}))
+   56675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67134: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/687.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/687.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e)

#### 1. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L4-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/687.js#L4-L199) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/687.js#L4)

```diff
-   65512: (rr, Lr, tr) => {
+   56782: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56686: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+ ... (180 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L6-L11` → after: `L201-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L201-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/687.js#L201-L223) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/687.js#L6-L11)

```diff
-       postprocessVertexShader: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "postprocessVertexShader",
-       Kr = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+       geometryVertexShaderWGSL: () => sU
+     });
+     var qU = yU(43243),
+       RU = yU(56680),
+       DU = yU(56686),
+       VU = yU(56734),
+       kU = yU(56743),
+       MU = yU(56688),
+       ZU = yU(56656),
+       nU = yU(56717),
+       TU = yU(67141),
+       hU = yU(56759),
+       PU = yU(56767),
+       pU = yU(56776),
+       mU = yU(56778),
+       CU = yU(56782),
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/688.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/688.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee)

#### 1. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L4-L30` → after: `L4-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L4-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/688.js#L4-L378) · [Before (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/688.js#L4-L30)

```diff
-   65545: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       WorldCodeAiOutOfUsage: () => br
-     });
-     var pr = tr(1317),
-       sr = tr(1678),
-       Kr = tr(2369),
-       Cr = tr(1423);
- 
-     function br(rr) {
-       let {
-         onGetHyperRank: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, pr.z)();
- ... (11 more removed lines; see GitHub link above)
+   56782: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56686: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+ ... (359 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/689.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/689.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a)

#### 1. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L4-L31` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/689.js#L4-L298) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/689.js#L4-L31)

```diff
-   65566: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       particlesPixelShader: () => jr
-     });
-     var pr = tr(42634),
-       sr = tr(55339),
-       Kr = tr(55346),
-       Cr = tr(55433),
-       br = tr(55398),
-       kr = tr(55242),
-       Sr = tr(55169),
-       Rr = tr(55404),
-       Nr = tr(55442),
-       yr = tr(55446),
-       qr = tr(55468),
-       Br = tr(55472);
- ... (12 more removed lines; see GitHub link above)
+   56931: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56917: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (279 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/690.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/690.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421)

#### 1. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/690.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/690.js#L4)

```diff
-   65587: (rr, Lr, tr) => {
+   56931: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/690.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/690.js#L6)

```diff
-       allocateF64Mat4: () => sr
+       b: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/690.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/690.js#L8-L11)

```diff
-     var pr = tr(55013);
- 
-     function sr() {
-       return new pr.e(16)
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 4. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L13` → after: `L16-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L16-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/690.js#L16-L193) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/690.js#L13)

```diff
-     sr["@@MAT4_STORAGE_F64@@"] = !0
+   },
+   56917: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56969: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (162 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/691.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/691.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069)

#### 1. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/691.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/691.js#L4)

```diff
-   65590: (rr, Lr, tr) => {
+   56931: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56917: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L6-L9` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/691.js#L97) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/691.js#L6-L9)

```diff
-       applyLightFoOffset: () => Cr,
-       getFloatingOriginOffset: () => sr,
-       lightFoVersion: () => Kr,
-       wrapRenderableForFO: () => br
+       skyPixelShaderWGSL: () => wU
```

#### 3. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L11-L57` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/691.js#L99-L121) · [Before (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/691.js#L11-L57)

```diff
-     var pr = tr(55017);
- 
-     function sr(rr) {
-       const Lr = rr.camera;
-       if (!Lr) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const tr = Lr.worldMatrix;
-       return {
-         x: tr[12],
-         y: tr[13],
-         z: tr[14]
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56917),
+       DU = yU(56746),
+       VU = yU(56926),
+       kU = yU(56675),
+       MU = yU(56931),
+       ZU = yU(56961),
+       nU = yU(56969);
+     const TU = "imageProcessingCompatibility",
+       hU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[TU] || (qU.c.IncludesShadersStoreWGSL[TU] = hU);
+     const PU = {
+         name: TU,
+         shader: hU
+       },
+       pU = "skyPixelShader",
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/692.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/692.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff)

#### 1. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L4-L9` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/692.js#L4-L14) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/692.js#L4-L9)

```diff
-   65592: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       const br = Lr,
-         kr = pr,
-         Sr = tr;
-       rr[Sr + 0] = br[kr + 0], rr[Sr + 1] = br[kr + 1], rr[Sr + 2] = br[kr + 2], rr[Sr + 3] = br[kr + 3], rr[Sr + 4] = br[kr + 4], rr[Sr + 5] = br[kr + 5], rr[Sr + 6] = br[kr + 6], rr[Sr + 7] = br[kr + 7], rr[Sr + 8] = br[kr + 8], rr[Sr + 9] = br[kr + 9], rr[Sr + 10] = br[kr + 10 … [truncated]
+   56675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 2. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L11-L18` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/692.js#L16-L30) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/692.js#L11-L18)

```diff
- 
-     function sr(rr) {
-       return (Lr, tr, sr, Kr) => {
-         const Cr = rr.camera;
-         if (!Cr) return void pr(Lr, tr, sr, Kr, 0, 0, 0);
-         const br = Cr.worldMatrix;
-         pr(Lr, tr, sr, Kr, br[12], br[13], br[14])
-       }
+   },
+   66897: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdDecodePixelShaderWGSL: () => MU
+     });
+     var qU = yU(43243),
+       RU = yU(56675);
+     const DU = "rgbdDecodePixelShader",
+       VU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     qU.c.ShadersStoreWGSL[DU] || (qU.c.ShadersStoreWGSL[DU] = VU);
+     const kU = [RU.e];
+     for (const ZU of kU) qU.c.IncludesShadersStoreWGSL[ZU.name] || (qU.c.IncludesShadersStoreWGSL[ZU.name] = ZU.shader);
+     const MU = {
+       name: DU,
+       shader: VU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/693.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/693.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c)

#### 1. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/693.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/693.js#L4-L6)

```diff
-   65597: (rr, Lr, tr) => {
-     function pr(rr) {
-       return rr.features.has("timestamp-query")
+   56675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 2. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L8-L32` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/693.js#L16-L30) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/693.js#L8-L32)

```diff
- 
-     function sr(rr) {
-       return pr(rr) ? {
-         device: rr,
-         markerPipeline: rr.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: rr.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
-         }),
-         querySet: rr.createQuerySet({
-           type: "timestamp",
-           count: 2
- ... (9 more removed lines; see GitHub link above)
+   },
+   66923: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdEncodePixelShaderWGSL: () => MU
+     });
+     var qU = yU(43243),
+       RU = yU(56675);
+     const DU = "rgbdEncodePixelShader",
+       VU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     qU.c.ShadersStoreWGSL[DU] || (qU.c.ShadersStoreWGSL[DU] = VU);
+     const kU = [RU.e];
+     for (const ZU of kU) qU.c.IncludesShadersStoreWGSL[ZU.name] || (qU.c.IncludesShadersStoreWGSL[ZU.name] = ZU.shader);
+     const MU = {
+       name: DU,
+       shader: VU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/694.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/694.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13)

#### 1. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L4-L7` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/694.js#L4-L14) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/694.js#L4-L7)

```diff
-   65601: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       for (const tr of rr._frameGraph._tasks)
-         if (tr?._config && tr._colorAttachment && (tr._config.rt === Lr.scRT || tr._config.rst === Lr.scRT)) return tr
+   56782: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 2. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L9-L21` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/694.js#L16-L27) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/694.js#L9-L21)

```diff
- 
-     function sr(rr, Lr) {
-       const tr = rr._renderingContexts[rr._renderingContexts.length - 1];
-       if (!tr?._frameGraph) return;
-       const sr = pr(Lr, rr);
-       if (!sr) return;
-       if (1 === rr.msaaSamples) return void(sr._config.clr = !1);
-       const Kr = sr.enabled;
-       sr._config.clr = !0, sr.enabled = !1, Lr._beforeRender.unshift((() => {
-         const Lr = pr(tr, rr),
-           Cr = Lr?._config.rst === rr.scRT && Lr._config.rt._colorView;
-         sr.enabled = !!Cr && Kr, sr._config.clr = !Cr, Cr && (sr._colorAttachment.view = Cr)
-       }))
+   },
+   56686: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimationDeclaration",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 3. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L24-L25` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/694.js#L149-L171) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/694.js#L24-L25)

```diff
-       configureSwapchainOverlayScene: () => sr
-     })
+       colorVertexShaderWGSL: () => KU
+     });
+     var qU = yU(43243),
+       RU = yU(56680),
+       DU = yU(56686),
+       VU = yU(56717),
+       kU = yU(56721),
+       MU = yU(56688),
+       ZU = yU(56776),
+       nU = yU(56778),
+       TU = yU(56782),
+       hU = yU(56808),
+       PU = yU(56812),
+       pU = yU(56818);
+     const mU = "colorVertexShader",
+       CU = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/695.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/695.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f)

#### 1. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/695.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/695.js#L4)

```diff
-   65607: (rr, Lr, tr) => {
+   56801: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/695.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/695.js#L6)

```diff
-       createShadowTask: () => Kr
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/695.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/695.js#L8-L11)

```diff
-     var pr = null;
- 
-     function sr(rr) {
-       return pr?.get(rr)
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 4. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L13-L71` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/695.js#L16-L27) · [Before (L13-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/695.js#L13-L71)

```diff
- 
-     function Kr(rr, Lr) {
-       const tr = new Set;
-       0;
-       const pr = {
-         name: "XN",
-         engine: rr,
-         Se: Lr,
-         _passes: [],
-         async _preload() {
-           const rr = [];
-           for (const tr of Lr.lights) {
-             const Lr = tr.shadowGenerator,
-               pr = Lr ? sr(Lr) : null;
-             Lr?._preloadShadowTask && pr && rr.push(Cr(Lr, pr))
-           }
- ... (43 more removed lines; see GitHub link above)
+   },
+   56709: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 5. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L73-L74` → after: `L29-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L29-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/695.js#L29-L105) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/695.js#L73-L74)

```diff
-     async function Cr(rr, Lr) {
-       rr._preloadPending = Lr, await (rr._preloadShadowTask?.(Lr)), rr._preloadPending === Lr && (rr._preloadPending = void 0)
+   },
+   67141: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "harmonicsFunctions",
+       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67129: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/696.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/696.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e)

#### 1. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/696.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/696.js#L4)

```diff
-   65609: (rr, Lr, tr) => {
+   56808: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56717: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L6-L9` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/696.js#L84) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/696.js#L6-L9)

```diff
-       A: () => Sr,
-       B: () => Nr,
-       C: () => Rr,
-       X: () => yr
+       particlesVertexShaderWGSL: () => PU
```

#### 3. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L11-L288` → after: `L86-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/696.js#L86-L100) · [Before (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/696.js#L11-L288)

```diff
-     var pr = tr(54999),
-       sr = (rr, Lr) => rr.order - Lr.order;
- 
-     function Kr(rr, Lr, tr) {
-       rr.pendingDisposers.set(Lr, tr)
-     }
- 
-     function Cr(rr, Lr, tr) {
-       tr && rr.pendingDisposers.get(Lr) === tr && rr.pendingDisposers.delete(Lr)
-     }
-     var br = null,
-       kr = null;
- 
-     function Sr(rr, Lr, tr, pr) {
-       if (!Lr || tr.material !== Lr) return pr ?? Promise.resolve();
-       const sr = Nr(rr, Lr._buildGroup, tr);
- ... (262 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56717),
+       DU = yU(56721),
+       VU = yU(56746),
+       kU = yU(56808),
+       MU = yU(56812),
+       ZU = yU(56827);
+     const nU = "particlesVertexShader",
+       TU = "attribute position: vec3f;attribute color: vec4f;attribute angle: f32;attribute size: vec2f;\n#ifdef ANIMATESHEET\nattribute cellIndex: f32;\n#endif\n#ifndef BILLBOARD\nattribute direction: vec3f;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute direction: vec3f;\n#endif … [truncated]
+     qU.c.ShadersStoreWGSL[nU] || (qU.c.ShadersStoreWGSL[nU] = TU);
+     const hU = [RU.e, DU.c, VU.c, kU.c, MU.e, ZU.d];
+     for (const pU of hU) qU.c.IncludesShadersStoreWGSL[pU.name] || (qU.c.IncludesShadersStoreWGSL[pU.name] = pU.shader);
+     const PU = {
+       name: nU,
+       shader: TU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/697.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/697.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64)

#### 1. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/697.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/697.js#L4)

```diff
-   65627: (rr, Lr, tr) => {
+   56808: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56717: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/697.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/697.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => Cr
+       skyVertexShaderWGSL: () => PU
```

#### 3. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/697.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/697.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "postprocessVertexShader",
-       Kr = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56746),
+       DU = yU(56717),
+       VU = yU(56721),
+       kU = yU(56808),
+       MU = yU(56827),
+       ZU = yU(56812);
+     const nU = "skyVertexShader",
+       TU = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
+     qU.c.ShadersStoreWGSL[nU] || (qU.c.ShadersStoreWGSL[nU] = TU);
+     const hU = [RU.c, DU.e, VU.c, kU.c, MU.d, ZU.e];
+     for (const pU of hU) qU.c.IncludesShadersStoreWGSL[pU.name] || (qU.c.IncludesShadersStoreWGSL[pU.name] = pU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/698.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/698.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2)

#### 1. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L4` → after: `L4-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/698.js#L4-L200) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/698.js#L4)

```diff
-   65645: (rr, Lr, tr) => {
+   56936: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56908: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+ ... (181 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L6-L11` → after: `L202-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/698.js#L202-L227) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/698.js#L6-L11)

```diff
-       lod3DPixelShader: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "lod3DPixelShader",
-       Kr = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+       geometryPixelShaderWGSL: () => OU
+     });
+     var qU = yU(43243),
+       RU = yU(56838),
+       DU = yU(56917),
+       VU = yU(56901),
+       kU = yU(56876),
+       MU = yU(56908),
+       ZU = yU(56675),
+       nU = yU(67160),
+       TU = yU(56656),
+       hU = yU(67134),
+       PU = yU(67309),
+       pU = yU(67219),
+       mU = yU(56882),
+       CU = yU(67314),
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/699.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/699.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6)

#### 1. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/699.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/699.js#L4-L6)

```diff
-   65653: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       lodCubePixelShader: () => Cr
+   56936: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L8-L11` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/699.js#L8-L64) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/699.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "lodCubePixelShader",
-       Kr = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56908: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     yU(56876);
+     const RU = "bumpFragmentFunctions",
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/700.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/700.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395)

#### 1. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/700.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/700.js#L4)

```diff
-   65656: (rr, Lr, tr) => {
+   56931: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56917: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/700.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/700.js#L6)

```diff
-       lodPixelShader: () => Cr
+       colorPixelShaderWGSL: () => TU
```

#### 3. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/700.js#L60-L69) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/700.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "lodPixelShader",
-       Kr = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56917),
+       DU = yU(56926),
+       VU = yU(56931),
+       kU = yU(56969);
+     const MU = "colorPixelShader",
+       ZU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     qU.c.ShadersStoreWGSL[MU] || (qU.c.ShadersStoreWGSL[MU] = ZU);
+     const nU = [RU.d, DU.e, VU.b, kU.e];
+     for (const hU of nU) qU.c.IncludesShadersStoreWGSL[hU.name] || (qU.c.IncludesShadersStoreWGSL[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/701.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/701.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e)

#### 1. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/701.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/701.js#L4-L6)

```diff
-   65661: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       lod3DPixelShaderWGSL: () => Cr
+   56987: (UU, oU, yU) => {
+     function qU(UU) {
+       return Math.floor(UU / 8)
+     }
+ 
+     function RU(UU) {
+       return 1 << UU % 8
+     }
+     yU.d(oU, {
+       OptimizeIndices: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/701.js#L15-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/701.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "lod3DPixelShader",
-       Kr = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     class DU {
+       constructor(UU) {
+         this.size = UU, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(UU) {
+         if (UU >= this.size) throw new RangeError("Bit index out of range");
+         const oU = qU(UU),
+           yU = RU(UU);
+         return 0 !== (this._byteArray[oU] & yU)
+       }
+       set(UU, oU) {
+         if (UU >= this.size) throw new RangeError("Bit index out of range");
+         const yU = qU(UU),
+           DU = RU(UU);
+         oU ? this._byteArray[yU] |= DU : this._byteArray[yU] &= ~DU
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/702.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/702.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525)

#### 1. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L4` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/702.js#L4-L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/702.js#L4)

```diff
-   65670: (rr, Lr, tr) => {
+   66772: (UU, oU, yU) => {
+     var qU;
```

#### 2. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L6-L15` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/702.js#L7-L11) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/702.js#L6-L15)

```diff
-       lodCubePixelShaderWGSL: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "lodCubePixelShader",
-       Kr = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+         ShaderLanguage: () => qU
+       }),
+       function(UU) {
+         UU[UU.GLSL = 0] = "GLSL", UU[UU.WGSL = 1] = "WGSL"
+       }(qU || (qU = {}))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/703.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/703.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8)

#### 1. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/703.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/703.js#L4)

```diff
-   65673: (rr, Lr, tr) => {
+   66775: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/703.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/703.js#L6)

```diff
-       lodPixelShaderWGSL: () => Cr
+       postprocessVertexShader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/703.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/703.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "lodPixelShader",
-       Kr = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "postprocessVertexShader",
+       DU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/704.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/704.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33)

#### 1. `bundles/bloxd.io/chunks/js/704.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/704.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/704.js#L4)

```diff
-   65675: (rr, Lr, tr) => {
+   66809: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/704.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/704.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/704.js#L6)

```diff
-       passPixelShaderWGSL: () => Cr
+       WorldCodeAiOutOfUsage: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/704.js` (Changed code · before: `L8-L14` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/704.js#L8-L30) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/704.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "passPixelShader",
-       Kr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(1440),
+       RU = yU(1799),
+       DU = yU(2510),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         onGetHyperRank: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, qU.J)();
+       return (0, VU.jsxs)("div", {
+         className: "WorldCodeAiOutOfUsage",
+         children: [(0, VU.jsx)("p", {
+           className: "WorldCodeAiOutOfUsageText",
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/705.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/705.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03)

#### 1. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/705.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/705.js#L4)

```diff
-   65680: (rr, Lr, tr) => {
+   66830: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/705.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/705.js#L6)

```diff
-       passPixelShader: () => Cr
+       particlesPixelShader: () => lU
```

#### 3. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L8-L11` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/705.js#L8-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/705.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "passPixelShader",
-       Kr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56517),
+       DU = yU(56526),
+       VU = yU(56605),
+       kU = yU(56574),
+       MU = yU(56429),
+       ZU = yU(56342),
+       nU = yU(56583),
+       TU = yU(56608),
+       hU = yU(56616),
+       PU = yU(56635),
+       pU = yU(56641);
+     const mU = "geometryRenderingFragment",
+       CU = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     qU.c.IncludesShadersStore[mU] || (qU.c.IncludesShadersStore[mU] = CU);
+     const wU = {
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/706.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/706.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50)

#### 1. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/706.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/706.js#L4-L6)

```diff
-   65683: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       passCubePixelShaderWGSL: () => Cr
+   66866: (UU, oU, yU) => {
+     yU.d(oU, {
+       allocateF64Mat4: () => RU
```

#### 2. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/706.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/706.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "passCubePixelShader",
-       Kr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(56184);
+ 
+     function RU() {
+       return new qU.g(16)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/707.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/707.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203)

#### 1. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/707.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/707.js#L4)

```diff
-   65690: (rr, Lr, tr) => {
+   66874: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/707.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/707.js#L6)

```diff
-       passCubePixelShader: () => Cr
+       applyLightFoOffset: () => VU,
+       getFloatingOriginOffset: () => RU,
+       lightFoVersion: () => DU,
+       wrapRenderableForFO: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L14` → after: `L11-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/707.js#L11-L57) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/707.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "passCubePixelShader",
-       Kr = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(56188);
+ 
+     function RU(UU) {
+       const oU = UU.camera;
+       if (!oU) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const yU = oU.worldMatrix;
+       return {
+         x: yU[12],
+         y: yU[13],
+         z: yU[14]
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/708.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/708.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692)

#### 1. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/708.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/708.js#L4)

```diff
-   65716: (rr, Lr, tr) => {
+   66877: (UU, oU, yU) => {
+     function qU(UU, oU, yU, qU, RU, DU, VU) {
+       const kU = oU,
+         MU = qU,
+         ZU = yU;
+       UU[ZU + 0] = kU[MU + 0], UU[ZU + 1] = kU[MU + 1], UU[ZU + 2] = kU[MU + 2], UU[ZU + 3] = kU[MU + 3], UU[ZU + 4] = kU[MU + 4], UU[ZU + 5] = kU[MU + 5], UU[ZU + 6] = kU[MU + 6], UU[ZU + 7] = kU[MU + 7], UU[ZU + 8] = kU[MU + 8], UU[ZU + 9] = kU[MU + 9], UU[ZU + 10] = kU[MU + 10 … [truncated]
+     }
+ 
+     function RU(UU) {
+       return (oU, yU, RU, DU) => {
+         const VU = UU.camera;
+         if (!VU) return void qU(oU, yU, RU, DU, 0, 0, 0);
+         const kU = VU.worldMatrix;
+         qU(oU, yU, RU, DU, kU[12], kU[13], kU[14])
+       }
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L6-L15` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/708.js#L21-L23) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/708.js#L6-L15)

```diff
-       fxaaPixelShaderWGSL: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fxaaPixelShader",
-       Kr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+       makePackMeshWorld: () => RU,
+       packMat4IntoF32WithOffset: () => qU
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/709.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/709.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9)

#### 1. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/709.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/709.js#L4)

```diff
-   65723: (rr, Lr, tr) => {
+   66883: (UU, oU, yU) => {
+     function qU(UU) {
+       return UU.features.has("timestamp-query")
+     }
+ 
+     function RU(UU) {
+       return qU(UU) ? {
+         device: UU,
+         markerPipeline: UU.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: UU.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/709.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/709.js#L6-L15)

```diff
-       fxaaVertexShaderWGSL: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fxaaVertexShader",
-       Kr = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+       createGpuFrameTimer: () => RU,
+       destroyGpuFrameTimer: () => MU,
+       gpuFrameTimerBegin: () => DU,
+       gpuFrameTimerEnd: () => VU,
+       gpuFrameTimerResolve: () => kU,
+       gpuTimingSupportedFor: () => qU
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/710.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/710.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f)

#### 1. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/710.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/710.js#L4)

```diff
-   65729: (rr, Lr, tr) => {
+   66888: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       for (const yU of UU._frameGraph._tasks)
+         if (yU?._config && yU._colorAttachment && (yU._config.rt === oU.scRT || yU._config.rst === oU.scRT)) return yU
+     }
+ 
+     function RU(UU, oU) {
+       const yU = UU._renderingContexts[UU._renderingContexts.length - 1];
+       if (!yU?._frameGraph) return;
+       const RU = qU(oU, UU);
+       if (!RU) return;
+       if (1 === UU.msaaSamples) return void(RU._config.clr = !1);
+       const DU = RU.enabled;
+       RU._config.clr = !0, RU.enabled = !1, oU._beforeRender.unshift((() => {
+         const oU = qU(yU, UU),
+           VU = oU?._config.rst === UU.scRT && oU._config.rt._colorView;
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/710.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/710.js#L6-L15)

```diff
-       fxaaPixelShader: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fxaaPixelShader",
-       Kr = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+       configureSwapchainOverlayScene: () => RU
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/711.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/711.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2)

#### 1. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/711.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/711.js#L4-L6)

```diff
-   65732: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       fxaaVertexShader: () => Cr
+   66890: (UU, oU, yU) => {
+     yU.d(oU, {
+       createShadowTask: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/711.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/711.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "fxaaVertexShader",
-       Kr = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = null;
+ 
+     function RU(UU) {
+       return qU?.get(UU)
+     }
+ 
+     function DU(UU, oU) {
+       const yU = new Set;
+       0;
+       const qU = {
+         name: "vT",
+         engine: UU,
+         kC: oU,
+         _passes: [],
+         async _preload() {
+           const UU = [];
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/712.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/712.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a)

#### 1. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/712.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/712.js#L4-L18)

```diff
-   65741: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55143), tr(55148);
-     const sr = "pbrUboDeclaration",
-       Kr = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65761: (rr, Lr, tr) => {
+   66892: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L20` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/712.js#L6-L9) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/712.js#L20)

```diff
-       pbrPixelShader: () => ct
+       A: () => ZU,
+       B: () => TU,
+       C: () => nU,
+       X: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L22-L245` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/712.js#L11-L288) · [Before (L22-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/712.js#L22-L245)

```diff
-     var pr = tr(42634),
-       sr = tr(55339),
-       Kr = tr(55346),
-       Cr = tr(55353),
-       br = tr(55333);
-     const kr = "pbrFragmentDeclaration",
-       Sr = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     pr.b.IncludesShadersStore[kr] || (pr.b.IncludesShadersStore[kr] = Sr);
-     const Rr = {
-       name: kr,
-       shader: Sr
-     };
-     var Nr = tr(55143),
-       yr = tr(55148),
-       qr = tr(65741),
-       Br = tr(55194),
- ... (208 more removed lines; see GitHub link above)
+     var qU = yU(56175),
+       RU = (UU, oU) => UU.order - oU.order;
+ 
+     function DU(UU, oU, yU) {
+       UU.pendingDisposers.set(oU, yU)
+     }
+ 
+     function VU(UU, oU, yU) {
+       yU && UU.pendingDisposers.get(oU) === yU && UU.pendingDisposers.delete(oU)
+     }
+     var kU = null,
+       MU = null;
+ 
+     function ZU(UU, oU, yU, qU) {
+       if (!oU || yU.material !== oU) return qU ?? Promise.resolve();
+       const RU = TU(UU, oU._buildGroup, yU);
+ ... (262 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/713.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/713.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d)

#### 1. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/713.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/713.js#L4-L6)

```diff
-   65757: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   66912: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       postprocessVertexShaderWGSL: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/713.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/713.js#L8-L195)

```diff
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65802: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "hdrFilteringFunctions",
-       Kr = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "postprocessVertexShader",
+       DU = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/714.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/714.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a)

#### 1. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/714.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/714.js#L4-L6)

```diff
-   65757: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   66928: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lod3DPixelShader: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/714.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/714.js#L8-L115)

```diff
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65955: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55143), tr(55148);
-     const sr = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lod3DPixelShader",
+       DU = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/715.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/715.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3)

#### 1. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/715.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/715.js#L4-L18)

```diff
-   65841: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55493), tr(55495);
-     const sr = "pbrUboDeclaration",
-       Kr = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65859: (rr, Lr, tr) => {
+   66930: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/715.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/715.js#L20)

```diff
-       pbrPixelShaderWGSL: () => Bt
+       lodCubePixelShader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/715.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/715.js#L22-L222)

```diff
-     var pr = tr(42634),
-       sr = tr(55672),
-       Kr = tr(55675),
-       Cr = tr(55684),
-       br = tr(55493),
-       kr = tr(55495),
-       Sr = tr(65841),
-       Rr = tr(55533),
-       Nr = tr(65866),
-       yr = tr(55692),
-       qr = tr(55708);
-     const Br = "samplerFragmentAlternateDeclaration",
-       ar = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     pr.b.IncludesShadersStoreWGSL[Br] || (pr.b.IncludesShadersStoreWGSL[Br] = ar);
-     const er = {
-       name: Br,
- ... (185 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodCubePixelShader",
+       DU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/716.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/716.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711)

#### 1. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/716.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/716.js#L4-L6)

```diff
-   65853: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   66933: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lodPixelShader: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L8-L210` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/716.js#L8-L11) · [Before (L8-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/716.js#L8-L210)

```diff
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65904: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "hdrFilteringFunctions",
-       Kr = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
- ... (187 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodPixelShader",
+       DU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/717.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/717.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4)

#### 1. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/717.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/717.js#L4-L6)

```diff
-   65853: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   66940: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lod3DPixelShaderWGSL: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L8-L88` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/717.js#L8-L11) · [Before (L8-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/717.js#L8-L88)

```diff
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   66005: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55493), tr(55495);
-     const sr = "openpbrUboDeclaration",
- ... (65 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lod3DPixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/718.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/718.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce)

#### 1. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/718.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/718.js#L4-L96)

```diff
-   65974: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "openpbrDielectricReflectance",
-       Kr = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65980: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
- ... (77 more removed lines; see GitHub link above)
+   66946: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L98` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/718.js#L6) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/718.js#L98)

```diff
-       openpbrPixelShader: () => bt
+       lodCubePixelShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L100-L285` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/718.js#L8-L11) · [Before (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/718.js#L100-L285)

```diff
-     var pr = tr(42634),
-       sr = tr(55339),
-       Kr = tr(55346),
-       Cr = tr(55353),
-       br = tr(65969),
-       kr = tr(55333);
-     const Sr = "openpbrFragmentDeclaration",
-       Rr = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     pr.b.IncludesShadersStore[Sr] || (pr.b.IncludesShadersStore[Sr] = Rr);
-     const Nr = {
-       name: Sr,
-       shader: Rr
-     };
-     var yr = tr(55143),
-       qr = tr(55148),
-       Br = tr(65955),
- ... (170 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodCubePixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/719.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/719.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523)

#### 1. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/719.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/719.js#L4-L83)

```diff
-   66013: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "openpbrDielectricReflectance",
-       Kr = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   66017: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
- ... (64 more removed lines; see GitHub link above)
+   66955: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L85` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/719.js#L6) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/719.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => Kt
+       lodPixelShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L87-L266` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/719.js#L8-L11) · [Before (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/719.js#L87-L266)

```diff
-     var pr = tr(42634),
-       sr = tr(55672),
-       Kr = tr(55675),
-       Cr = tr(55684),
-       br = tr(55493),
-       kr = tr(55495),
-       Sr = tr(66005),
-       Rr = tr(55533),
-       Nr = tr(65866),
-       yr = tr(55692),
-       qr = tr(55708),
-       Br = tr(65873);
-     const ar = "openpbrFragmentSamplersDeclaration",
-       er = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     pr.b.IncludesShadersStoreWGSL[ar] || (pr.b.IncludesShadersStoreWGSL[ar] = er);
-     const Zr = {
- ... (164 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodPixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/720.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/720.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4)

#### 1. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/720.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/720.js#L4)

```diff
-   66068: (rr, Lr, tr) => {
+   66959: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/720.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/720.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => Cr
+       passPixelShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/720.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/720.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "textureMergerPixelShader",
-       Kr = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "passPixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/721.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/721.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8)

#### 1. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/721.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/721.js#L4)

```diff
-   66074: (rr, Lr, tr) => {
+   66963: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/721.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/721.js#L6)

```diff
-       textureMergerPixelShader: () => Cr
+       passPixelShader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/721.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/721.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "textureMergerPixelShader",
-       Kr = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "passPixelShader",
+       DU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/722.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/722.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d)

#### 1. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/722.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/722.js#L4)

```diff
-   66077: (rr, Lr, tr) => {
+   66966: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/722.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/722.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => Cr
+       passCubePixelShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/722.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/722.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "proceduralVertexShader",
-       Kr = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "passCubePixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/723.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/723.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4)

#### 1. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/723.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/723.js#L4)

```diff
-   66086: (rr, Lr, tr) => {
+   66973: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/723.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/723.js#L6)

```diff
-       proceduralVertexShader: () => Cr
+       passCubePixelShader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/723.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/723.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "proceduralVertexShader",
-       Kr = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "passCubePixelShader",
+       DU = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/724.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/724.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc)

#### 1. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/724.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/724.js#L4)

```diff
-   66097: (rr, Lr, tr) => {
+   66991: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/724.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/724.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => Cr
+       fxaaPixelShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/724.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/724.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "greasedLinePixelShader",
-       Kr = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fxaaPixelShader",
+       DU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/725.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452)

#### 1. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/725.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/725.js#L4)

```diff
-   66111: (rr, Lr, tr) => {
+   66999: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/725.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/725.js#L6)

```diff
-       greasedLinePixelShader: () => Cr
+       fxaaVertexShaderWGSL: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/725.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/725.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "greasedLinePixelShader",
-       Kr = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fxaaVertexShader",
+       DU = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/726.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/726.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0)

#### 1. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/726.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/726.js#L4)

```diff
-   66114: (rr, Lr, tr) => {
+   67002: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/726.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/726.js#L6-L7)

```diff
-       rebuildScenePbrPipelines: () => br,
-       rebuildSceneRenderables: () => kr
+       fxaaPixelShader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L9-L192` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/726.js#L8-L14) · [Before (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/726.js#L9-L192)

```diff
-     var pr = tr(54999),
-       sr = (rr, Lr) => rr.order - Lr.order,
-       Kr = 8,
-       Cr = rr => kr(rr);
-     async function br(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await Sr(rr, "pbr", Lr)
-     }
-     async function kr(rr) {
-       await Sr(rr, void 0, !1)
-     }
-     async function Sr(rr, Lr, br) {
-       const kr = rr;
-       if (!kr._built && !br) return;
-       const Sr = kr._lightListVersion ?? 0,
-         Rr = kr.surface.engine,
- ... (168 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "fxaaPixelShader",
+       DU = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/90.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/90.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20)

#### 1. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L4)

```diff
-   35961: (rr, Lr, tr) => {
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

#### 2. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L6` → after: `L27-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L27-L156) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L6)

```diff
-       c: () => pr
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

#### 3. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L9-L35` → after: `L160-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L160-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L160-L185) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L9-L35)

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
+       },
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
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L37-L63` → after: `L187-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L187-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L187-L271) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L37-L63)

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
+       pU = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
+       },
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
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L65-L91` → after: `L273-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L273-L280) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L65-L91)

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
+       itemTexture: "slime_trail",
+       solid: !1,
+       model: "rotatable",
+       modelScale: 8,
+       customModelInfo: {
+         yOffset: -.5,
+         unlit: !0,
+         yRotOffset: -Math.PI / 2
```

#### 6. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L93-L119` → after: `L282-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L282-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L282-L661) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L93-L119)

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

#### 7. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L121-L146` → after: `L663-L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L663-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L663-L13020) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L121-L146)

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

#### 8. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L148-L173` → after: `L13022-L13265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13022-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L13022-L13265) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L148-L173)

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

#### 9. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L175-L205` → after: `L13267-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13267-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L13267-L13599) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L175-L205)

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

#### 10. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L207-L234` → after: `L13601-L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13601-L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L13601-L15172) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L207-L234)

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
+ ... (1556 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L236-L262` → after: `L15174-L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15174-L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15174-L15175) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L236-L262)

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
+       nU = {
+         underside: "electric_drill_bottom"
```

#### 12. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L264-L292` → after: `L15177-L15178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15177-L15178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15177-L15178) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L264-L292)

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
+       TU = {
+         underside: "deep_drill_bottom"
```

#### 13. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L294-L322` → after: `L15180-L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15180-L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15180-L15181) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L294-L322)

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
+       hU = {
+         backRuns: !0
```

#### 14. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L324-L351` → after: `L15183-L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15183-L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15183-L15184) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L324-L351)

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
+       PU = {
+         backRuns: !0
```

#### 15. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L353-L379` → after: `L15186-L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15186-L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15186-L15187) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L353-L379)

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
+       pU = {
+         underside: "sky_tap_bottom"
```

#### 16. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L381-L409` → after: `L15189-L15190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15189-L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15189-L15190) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L381-L409)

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
+       mU = {
+         uniform: !0
```

#### 17. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L411-L438` → after: `L15192-L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15192-L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15192-L15463) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L411-L438)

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
+           interpolateFrames: !1
+         },
+         wire_mill_side: {
+ ... (256 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L440-L465` → after: `L15465-L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15465-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15465-L15511) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L440-L465)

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

#### 19. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L467-L494` → after: `L15513-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15513-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15513-L15515) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L467-L494)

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

#### 20. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L496-L524` → after: `L15517-L15619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L15517-L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L15517-L15619) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L496-L524)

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

#### 21. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L527` → after: `L16112-L16520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L16112-L16520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/90.js#L16112-L16520) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/90.js#L527)

```diff
-     for (const sr of Object.values(pr)) sr.msPerRound = 60 / sr.fireRate * 1e3, sr.msPerRoundTouchScreen = void 0 !== sr.fireRateWithHeldTouch ? 60 / sr.fireRateWithHeldTouch * 1e3 : sr.msPerRound, sr.cadenceMs ??= sr.msPerRound, sr.altYVelocityInaccuracy ??= sr.yVelocityInaccura … [truncated]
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 1. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/91.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/91.js#L4)

```diff
-   39227: (rr, Lr, tr) => {
+   36461: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/91.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/91.js#L6-L11)

```diff
-       e: () => Cr,
-       h: () => kr,
-       j: () => Sr,
-       n: () => Rr,
-       r: () => br,
-       u: () => er
+       b: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41-L53` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/91.js#L9-L524) · [Before (L41-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/91.js#L41-L53)

```diff
-       name: "diamondVariants",
-       materials: Kr.o,
-       kinds: Kr.k.map((rr => rr.trimStart())),
-       inheritsFrom: rr => ({
-         material: "Diamond",
-         kind: rr
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (rr, Lr) => {
-         if ("Fragment" === Lr) return {
-           translationKey: "Magmasteel" === rr ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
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

#### 4. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L56-L9613` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/91.js#L527) · [Before (L56-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/91.js#L56-L9613)

```diff
- 
-     function yr(rr) {
-       return {
-         translationKey: `item:${(0,pr.Te)(rr)}`
-       }
-     }
-     const qr = {
-         name: "decorativeArmour",
-         materials: Kr.h,
-         kinds: sr.d,
-         inheritsFrom: rr => ({
-           material: "Diamond",
-           kind: rr
-         }),
-         displayName: yr
-       },
- ... (9542 more removed lines; see GitHub link above)
+     for (const RU of Object.values(qU)) RU.msPerRound = 60 / RU.fireRate * 1e3, RU.msPerRoundTouchScreen = void 0 !== RU.fireRateWithHeldTouch ? 60 / RU.fireRateWithHeldTouch * 1e3 : RU.msPerRound, RU.cadenceMs ??= RU.msPerRound, RU.altYVelocityInaccuracy ??= RU.yVelocityInaccura … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 1. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/92.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/92.js#L4)

```diff
-   39235: (rr, Lr, tr) => {
+   39942: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7` → after: `L9427-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9427-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/92.js#L9427-L9432) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/92.js#L7)

```diff
-       i: () => sr
+       h: () => kU,
+       i: () => TU,
+       k: () => hU,
+       o: () => MU,
+       s: () => wU,
+       v: () => pU
```

#### 3. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L9-L10` → after: `L9434-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9434-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/92.js#L9434-L9666) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/92.js#L9-L10)

```diff
-     const pr = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       sr = 50 == tr.j ? ["canAutoStep", "speedMultiplier"] : null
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/93.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/93.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b)

#### 1. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L4-L340` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/93.js#L4-L10) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/93.js#L4-L340)

```diff
-   39244: (rr, Lr, tr) => {
-     if (tr.d(Lr, {
-         d: () => kr,
-         f: () => sr,
-         h: () => Cr,
-         j: () => Kr,
-         l: () => jr,
-         n: () => Zr
-       }), 50 == tr.j) var pr = tr(39251);
-     const sr = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       Kr = ["Blade", "Guard", "Handle"],
-       Cr = {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/94.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/94.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030)

#### 1. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L4-L40374` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L4-L131) · [Before (L4-L40374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L4-L40374)

```diff
-   40506: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => Kr
-     });
-     var pr = tr(40511),
-       sr = tr.n(pr);
- 
-     function Kr(rr) {
-       var Lr = [],
-         tr = [],
-         pr = null;
- 
-       function Kr(tr, sr) {
-         var Kr = pr[tr],
-           br = pr[sr];
-         Kr && br && (function(rr, Lr, tr, pr) {
- ... (40355 more removed lines; see GitHub link above)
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

#### 2. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40378-L40412` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L137-L139) · [Before (L40378-L40412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40378-L40412)

```diff
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       Sr = {
-         JC: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
-         canRun: !1,
-         jumpMultiplier: 2.25,
-         canAutoStep: !0,
- ... (19 more removed lines; see GitHub link above)
+         Blade: 1,
+         Guard: .6,
+         Handle: .4
```

#### 3. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40415-L40537` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L145-L148) · [Before (L40415-L40537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40415-L40537)

```diff
-         JC: 3,
-         gravityMultiplier: 4,
-         jumpMultiplier: 3,
-         speedMultiplier: 10,
-         fluidSpeedMultiplier: .04,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Off Roader"
-         },
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: Rr,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
- ... (107 more removed lines; see GitHub link above)
+         defence: {
+           name: "Bulwark",
+           amount: .06,
+           describe: UU => `${aU(.06*UU)} less damage taken`
```

#### 4. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40539-L40542` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L150-L153) · [Before (L40539-L40542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40539-L40542)

```diff
-         airborneMode: {
-           activeMovementType: pr.j.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
+         coins: {
+           name: "Midas",
+           amount: 4,
+           describe: UU => `Mobs you slay drop ${Math.round(4*UU)}+ extra coins`
```

#### 5. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40544-L40549` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L155-L159) · [Before (L40544-L40549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40544-L40549)

```diff
-         airborneMovement: Br(13)
-       },
-       er = {
-         [pr.g.WOOD]: {},
-         [pr.g.IRON]: {
-           airborneMovement: Br(17)
+         crit: {
+           name: "Keen Edge",
+           chance: .12,
+           amount: .6,
+           describe: UU => `${aU(.12*UU)} chance to strike for +60% damage`
```

#### 6. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40551-L40552` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L161-L164) · [Before (L40551-L40552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40551-L40552)

```diff
-         [pr.g.GOLD]: {
-           airborneMovement: Br(21)
+         bossBane: {
+           name: "Bossbane",
+           amount: .2,
+           describe: UU => `+${aU(.2*UU)} damage to bosses`
```

#### 7. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40554-L40565` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L166-L171) · [Before (L40554-L40565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40554-L40565)

```diff
-         [pr.g.DIAMOND]: {
-           airborneMovement: Br(25)
-         }
-       },
-       Zr = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...wr("Red"),
-         airborneMode: {
-           activeMovementType: pr.j.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
+         firePool: {
+           name: "Magma Pool",
+           chance: .15,
+           amount: .12,
+           cooldownMs: 3e3,
+           describe: UU => `${aU(.15*UU)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 8. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40567-L40568` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L173-L176) · [Before (L40567-L40568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40567-L40568)

```diff
-         airborneMovement: {
-           model: "heading"
+         lifesteal: {
+           name: "Bloodthirst",
+           amount: .06,
+           describe: UU => `Heal ${aU(.06*UU)} of the damage you deal`
```

#### 9. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40570-L40573` → after: `L178-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L178-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L178-L183) · [Before (L40570-L40573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40570-L40573)

```diff
-         airborneFallSpeedLimit: {
-           maxFallSpeed: 3,
-           slowDownSeconds: .15,
-           compensateGravity: !0
+         starfall: {
+           name: "Starfall",
+           chance: .1,
+           amount: .6,
+           cooldownMs: 4e3,
+           describe: UU => `${aU(.1*UU)} chance to call a falling star that hits nearby mobs and slows them`
```

#### 10. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40577-L40851` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L187-L190) · [Before (L40577-L40851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40577-L40851)

```diff
-         [pr.b.YELLOW]: wr("Yellow"),
-         [pr.b.WHITE]: wr("White"),
-         [pr.b.RED]: wr("Red"),
-         [pr.b.PURPLE]: wr("Purple"),
-         [pr.b.PINK]: wr("Pink"),
-         [pr.b.ORANGE]: wr("Orange"),
-         [pr.b.MAGENTA]: wr("Magenta"),
-         [pr.b.LIME]: wr("Lime"),
-         [pr.b.LIGHT_GRAY]: wr("Light Gray"),
-         [pr.b.LIGHT_BLUE]: wr("Light Blue"),
-         [pr.b.GREEN]: wr("Green"),
-         [pr.b.GRAY]: wr("Gray"),
-         [pr.b.CYAN]: wr("Cyan"),
-         [pr.b.BROWN]: wr("Brown"),
-         [pr.b.BLUE]: wr("Blue"),
-         [pr.b.BLACK]: wr("Black")
- ... (259 more removed lines; see GitHub link above)
+         eclipseField: {
+           name: "Eclipse Field",
+           description: "Right-click: slow every mob within 6 blocks for 3s",
+           cooldownMs: 25e3
```

#### 11. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40853-L40854` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L192-L195) · [Before (L40853-L40854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40853-L40854)

```diff
-         "Iron Ladder": {
-           upForceScalar: 1.4
+         starfall: {
+           name: "Meteor Shower",
+           description: "Right-click: call five falling stars around you",
+           cooldownMs: 3e4
```

#### 12. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40856-L40857` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L197-L200) · [Before (L40856-L40857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40856-L40857)

```diff
-         "Maple Trapdoor": {
-           upForceScalar: .95
+         magmaWave: {
+           name: "Magma Wave",
+           description: "Right-click: lay a line of fire pools ahead of you",
+           cooldownMs: 2e4
```

#### 13. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40859-L40860` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L202-L205) · [Before (L40859-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40859-L40860)

```diff
-         "Pine Trapdoor": {
-           upForceScalar: .95
+         bloodPact: {
+           name: "Blood Pact",
+           description: "Right-click: heal 30% of your health",
+           cooldownMs: 4e4
```

#### 14. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40862-L40863` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L207-L210) · [Before (L40862-L40863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40862-L40863)

```diff
-         "Plum Trapdoor": {
-           upForceScalar: .95
+         moonDash: {
+           name: "Moon Dash",
+           description: "Right-click: dash forward, striking mobs you pass",
+           cooldownMs: 12e3
```

#### 15. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40865-L40866` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L212-L215) · [Before (L40865-L40866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40865-L40866)

```diff
-         "Cedar Trapdoor": {
-           upForceScalar: .95
+         warcry: {
+           name: "Warcry",
+           description: "Right-click: deal 30% more damage for 8s",
+           cooldownMs: 35e3
```

#### 16. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40868-L40869` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L217-L220) · [Before (L40868-L40869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40868-L40869)

```diff
-         "Aspen Trapdoor": {
-           upForceScalar: .95
+         quake: {
+           name: "Quake",
+           description: "Right-click: slam the ground, hurling mobs within 5 blocks",
+           cooldownMs: 18e3
```

#### 17. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40871-L40887` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L222-L225) · [Before (L40871-L40887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40871-L40887)

```diff
-         "Jungle Trapdoor": {
-           upForceScalar: .95
-         },
-         "Palm Trapdoor": {
-           upForceScalar: .95
-         },
-         "Pear Trapdoor": {
-           upForceScalar: .95
-         },
-         "Cherry Trapdoor": {
-           upForceScalar: .95
-         },
-         "Spectral Trapdoor": {
-           upForceScalar: .95
-         },
-         "Mango Trapdoor": {
- ... (1 more removed lines; see GitHub link above)
+         gildedEdge: {
+           name: "Gilded Edge",
+           description: "Right-click: your next 5 hits deal 50% more damage",
+           cooldownMs: 25e3
```

#### 18. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40890-L40936` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L228-L229) · [Before (L40890-L40936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40890-L40936)

```diff
-       Cr = (0, sr.kb)(pr.p, (rr => {
-         var Lr, tr, sr, Cr, br;
-         const kr = (0, pr.f)(rr);
-         return null !== (Lr = null !== (tr = null === (sr = Kr[kr]) || void 0 === sr ? void 0 : sr.upForceScalar) && void 0 !== tr ? tr : null === (Cr = pr.p[rr]) || void 0 === Cr || null === (br = Cr.climbableInside) || void 0 === br ? void 0 : br.upForceScalar) && void 0 !== Lr … [truncated]
-       }), Float64Array)
-   },
-   40020: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr, pr) {
-       return rr || Lr && (tr > 0 || pr)
-     }
-     tr.d(Lr, {
-       b: () => sr,
-       f: () => br,
-       i: () => pr,
-       j: () => Kr,
-       k: () => Cr
- ... (31 more removed lines; see GitHub link above)
+       mU = 51 == yU.j ? qU.b : null,
+       CU = "skyblock:forged:";
```

#### 19. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L40939-L40998` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L232) · [Before (L40939-L40998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L40939-L40998)

```diff
-       return rr && Lr === pr.k.DEFAULT
-     }
-     const Kr = 150,
-       Cr = 1.6,
-       br = 65,
-       kr = 500,
-       Sr = .6,
-       Rr = .5;
-     class Nr {
-       constructor() {
-         this.Fs = 0, this.Ds = 0, this.yVelocity = 0
-       }
-       reset() {
-         this.Fs = 0, this.Ds = 0, this.yVelocity = 0
-       }
-     }
- ... (44 more removed lines; see GitHub link above)
+       return `${UU} ${oU}`
```

#### 20. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41002-L41042` → after: `L237-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L237-L242) · [Before (L41002-L41042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41002-L41042)

```diff
-       return typeof yr !== vr[14] && yr ? (new yr).decode(new qr(rr)) : typeof Br !== vr[14] && Br ? Br.from(rr).toString("utf-8") : Zr(rr)
-     }
- 
-     function jr() {}
-     ur(Sr = {}, Rr = ["MYN:7+TFt4>l8HNn", 'y"ob>1;jDV~;m', "8t|IBlx{(y=$cE).]{q_x7#b_`e}MMXsu8*:?zl{g<lZ4@@]2^Hz@&u", "(NxNB)f:`f969},5_;.QrXwb%F+jW+NFa8/ICo4wN%b[2Ht!ucbWa", 'X"}s6hg9D&V]dhqvqB&s(ArHuXsEAaksNyoJ>XEmFX@TpC|IRu', "A]?dfhu", "~fx_PyAnl)w;ohF{A#M~$0*jL&Ur&a8", "PtXt … [truncated]
-       var rr, Lr, tr, pr = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       ur(rr = void 0, Lr = []);
-       try {
- ... (25 more removed lines; see GitHub link above)
+       let {
+         blade: oU,
+         guard: yU,
+         handle: qU
+       } = UU;
+       return `${CU}${oU.toLowerCase()}-${yU.toLowerCase()}-${qU.toLowerCase()}`
```

#### 21. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41114-L41166` → after: `L245-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L245-L253) · [Before (L41114-L41166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41114-L41166)

```diff
-         function gr(...rr) {
-           rr[vr[13]] = vr[1]
-         }
-         wr(115) in jr && gr(), rr[vr[51]] = vr[2]
-       }
-       const tr = rr[vr[51]] < vr[1] ? -rr[vr[8]] : rr[vr[8]],
-         pr = rr[vr[17]] !== vr[1] ? Math[vr[60]] / vr[17] : Math[vr[60]] / vr[16],
-         sr = rr[vr[7]] + tr * pr,
-         Cr = Kr[vr[10]][Lr(125)](rr[vr[2]][Lr(vr[61]) + Lr(vr[62]) + Lr(vr[63])], sr),
-         br = rr[vr[11]] / vr[74],
-         kr = Cr * (vr[2] - Math[Lr(126)](-fr * br)),
-         Nr = rr[vr[4]][Lr(vr[64]) + "te"] * br,
-         yr = Kr[vr[10]][Lr(vr[65])](kr, -Nr, Nr);
-       rr[vr[2]][Lr(vr[61]) + Lr(vr[62]) + Lr(vr[63])] = (rr[vr[2]][Lr(vr[61]) + Lr(vr[62]) + Lr(vr[63])] + yr) % (Math[vr[60]] * vr[16]);
-       const qr = Kr[vr[10]][Lr(vr[65])](Math[Lr(vr[67])](Cr) / (Math[vr[60]] / vr[16]), vr[1], vr[2]);
-       rr[vr[51]] !== vr[1] ? ur(rr[vr[16]].heading = rr[vr[51]] > vr[1] ? rr[vr[2]][Lr(vr[61]) + Lr(vr[62]) + Lr(vr[63])] : rr[vr[2]][Lr(vr[61]) + Lr(vr[62]) + Lr(vr[63])] + Math[vr[60]], rr[vr[16]][vr[66]] = rr[vr[9]] * Math[Lr(vr[67])](rr[vr[51]]) * (vr[2] - rr[vr[4]][Lr(130) + … [truncated]
- ... (37 more removed lines; see GitHub link above)
+     function FU(UU) {
+       if (! function(UU) {
+           return "string" === typeof UU && UU.startsWith(CU)
+         }(UU)) return null;
+       const oU = UU.slice(CU.length).split("-").map((UU => RU.find((oU => oU.toLowerCase() === UU))));
+       return 3 !== oU.length || oU.includes(void 0) ? null : {
+         blade: oU[0],
+         guard: oU[1],
+         handle: oU[2]
```

#### 22. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41213-L41265` → after: `L259-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L259-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L259-L278) · [Before (L41213-L41265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41213-L41265)

```diff
-       return rr.aU && rr.JC > 0 && rr.depenetrate && null === rr.vU
-     }
-     const Sr = {
-       base: [0, 0, 0],
-       max: [0, 0, 0]
-     };
- 
-     function Rr(rr, Lr, tr) {
-       const Kr = tr.base[1],
-         kr = Math.floor(Kr),
-         Rr = Cr(rr, tr, kr),
-         Nr = Rr - Kr;
-       if (!(Nr >= pr)) return 0;
-       if (br(Lr, tr, kr)) return 0;
-       const yr = Sr;
-       for (let pr = 0; pr < 3; pr++) yr.base[pr] = tr.base[pr], yr.max[pr] = tr.max[pr];
- ... (37 more removed lines; see GitHub link above)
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

#### 23. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41267-L41270` → after: `L280-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L280-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L280-L320) · [Before (L41267-L41270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41267-L41270)

```diff
-           const {
-             enchantments: Lr
-           } = Kr, tr = sr[Math.floor(rr.next() * sr.length)];
-           Lr[tr] = (null !== (Sr = Lr[tr]) && void 0 !== Sr ? Sr : 0) + 1, Lr[tr] >= br && sr.splice(sr.indexOf(tr), 1)
+           for (const DU of Object.keys(oU)) {
+             const UU = 3 === yU[DU] ? TU : 2 === yU[DU] ? nU : 1;
+             oU[DU] = rU(oU[DU] * UU)
+           }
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
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41272-L41273` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L322-L323) · [Before (L41272-L41273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41272-L41273)

```diff
-         return Kr
-       }
+       }(qU, null !== (oU = yU[RU]) && void 0 !== oU ? oU : {});
+       return yU === mU && eU.set(RU, CU), CU
```

#### 25. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41780-L41782` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L326-L327) · [Before (L41780-L41782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41780-L41782)

```diff
-     function sr(rr) {
-       var Lr = Kr(rr);
-       return tr(Lr)
+     function sU(UU, oU) {
+       return "Blade" === oU ? UU.blade : "Guard" === oU ? UU.guard : UU.handle
```

#### 26. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41786-L41857` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L331) · [Before (L41786-L41857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41786-L41857)

```diff
-       if (!tr.o(pr, rr)) {
-         var Lr = new Error("Cannot find module '" + rr + "'");
-         throw Lr.code = "MODULE_NOT_FOUND", Lr
-       }
-       return pr[rr]
-     }
-     sr.keys = function() {
-       return Object.keys(pr)
-     }, sr.resolve = Kr, rr.exports = sr, sr.id = 39381
-   },
-   40294: rr => {
-     rr.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
-   },
-   40217: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
- ... (56 more removed lines; see GitHub link above)
+       return Math.round(100 * UU) / 100
```

#### 27. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41860-L41861` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L334-L335) · [Before (L41860-L41861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41860-L41861)

```diff
-     function br(rr, Lr) {
-       return kr(rr) + 4 * kr(Lr)
+     function aU(UU) {
+       return `${Math.round(100*UU)}%`
```

#### 28. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L41865` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/94.js#L339) · [Before (L41865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/94.js#L41865)

```diff
-       return (Math.round(rr / (Math.PI / 2)) % 4 + 4) % 4
+       return `${UU>=0?"+":""}${aU(UU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/95.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/95.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557)

#### 1. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L4)

```diff
-   5943: (rr, Lr, tr) => {
+   39951: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L6)

```diff
-       e: () => AL,
+       b: () => MU,
```

#### 3. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L9-L10)

```diff
-       j: () => Lt,
-       n: () => mL,
+       k: () => ZU,
+       o: () => nU,
```

#### 4. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L12-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L12) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L12-L18)

```diff
-       t: () => WL,
-       v: () => XL,
-       z: () => EL,
-       C: () => Rt,
-       D: () => St,
-       E: () => ML,
-       F: () => JL
+       u: () => VU
```

#### 5. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L20-L56` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L14-L15) · [Before (L20-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L20-L56)

```diff
-     var pr = tr(2622);
-     const sr = Function.prototype.toString,
-       Kr = RegExp.prototype.exec,
-       Cr = Reflect.apply,
-       br = Function.prototype.call,
-       kr = Function.prototype.apply,
-       Sr = Function.prototype.bind,
-       Rr = Object.defineProperty,
-       Nr = Uint8Array;
-     let yr, qr;
-     try {
-       yr = globalThis.crypto, qr = void 0 === yr || null === yr ? void 0 : yr.getRandomValues
-     } catch {}
-     const Br = "bloxdBindApply";
-     let ar;
-     try {
- ... (21 more removed lines; see GitHub link above)
+     const qU = 51 == yU.j ? [0, -.55, .15] : null,
+       RU = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 6. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L58-L109` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L17-L18) · [Before (L58-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L58-L109)

```diff
-     function ur(rr, Lr) {
-       return rr === `function ${Lr}() { [native code] }` || rr === `function ${Lr}() {\n    [native code]\n}`
-     }
-     const Hr = 0,
-       Er = 1,
-       Yr = 2;
-     let Fr = Hr;
- 
-     function ir(rr, Lr, tr) {
-       if (Fr === Yr && cr === wr && ! function() {
-           const rr = gr;
-           return fr >= Zr && (lr(qr, yr, [rr]), fr = 0), rr[fr++] < 256 / er
-         }()) return function(rr, Lr, tr) {
-         return lr(rr, Lr, tr ?? 0)
-       }(...arguments);
-       if (Fr === Hr || cr === xr) return Cr(rr, Lr, tr);
- ... (36 more removed lines; see GitHub link above)
+     function DU(UU) {
+       return `Car Dash ${UU} Silhouette`
```

#### 7. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L113-L138` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L22) · [Before (L113-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L113-L138)

```diff
-       nr = rr >= 3 ? ir : Cr, Fr = rr % 3
-     }
-     const Wr = Function.prototype.toString,
-       Pr = Object.getOwnPropertyDescriptor,
-       or = Object.prototype.hasOwnProperty,
-       Or = RegExp.prototype.exec,
-       Ar = TextEncoder.prototype.encodeInto,
-       dr = String.prototype.startsWith,
-       Ir = Number.prototype.toString,
-       Xr = WeakMap.prototype.get,
-       Mr = WeakMap.prototype.set,
-       hr = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
-       mr = new TextEncoder,
-       Gr = new Uint8Array(1024),
-       Qr = 9999999,
-       Vr = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
- ... (10 more removed lines; see GitHub link above)
+       return kU(DU(UU))
```

#### 8. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L142-L143` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L26) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L142-L143)

```diff
-       const Lr = nr(Or, Vr, [rr]);
-       return null === Lr ? rr : Lr[1]
+       return `INTERNAL_MESH_Dash ${UU.replace(/^Car Dash /,"")}`
```

#### 9. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L145-L242` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L28) · [Before (L145-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L145-L242)

```diff
-     var LL = tr(2636);
-     const tL = Function.prototype.toString,
-       pL = Object.getOwnPropertyDescriptor,
-       sL = RegExp.prototype.exec,
-       KL = Object.prototype.hasOwnProperty,
-       CL = Set.prototype.has,
-       bL = WeakMap.prototype.get,
-       kL = WeakMap.prototype.set,
-       SL = Reflect.get,
-       RL = Object.getPrototypeOf,
-       NL = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
- 
-     function yL(rr, Lr, tr) {
-       return {
-         code: rr,
-         holder: Lr,
- ... (82 more removed lines; see GitHub link above)
+     const MU = 5;
```

#### 10. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L245-L272` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L31) · [Before (L245-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L245-L272)

```diff
-       let Lr;
-       try {
-         const tr = SL(globalThis, rr);
-         Lr = "function" === typeof tr ? tr.prototype : void 0
-       } catch {}
-       return () => Lr
-     }
- 
-     function gL(rr, Lr, tr) {
-       return tr.map((tr => yL(rr, Lr, tr)))
-     }
-     const cL = yL("rx", jL("HTMLCanvasElement"), "getContext"),
-       lL = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
-       fL = {
-         webgpu: [...gL("gd", jL("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...gL("gq", jL("GPUQueue"), ["submit", "writeBuffer"]), ...gL("ge", jL("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...gL("gp", jL("GPURenderPassEncoder … [truncated]
-         webgl: [...gL("g2", jL("WebGL2RenderingContext"), [...lL, "drawArraysInstanced", "drawElementsInstanced"]), cL],
- ... (12 more removed lines; see GitHub link above)
+       return `Car Dash Driver ${UU}`
```

#### 11. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L276-L504` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/95.js#L35) · [Before (L276-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/95.js#L276-L504)

```diff
-       try {
-         const Lr = bt(rr),
-           tr = nr(bL, HL, [Lr]);
-         return rt(tr, rr) ? FL(rr, !0) : `${FL(rr,!1)}${Ur(tr??Lr)}`
-       } catch {
-         return `${FL(rr,!1)}${Ur(void 0)}`
-       }
-     }
- 
-     function FL(rr, Lr) {
-       let {
-         code: tr,
-         key: pr
-       } = rr;
-       return `wh:${tr}${Lr?"-dbg":""}:${pr}`
-     }
- ... (213 more removed lines; see GitHub link above)
+       return kU(ZU(UU))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (518 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 1. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4-L34` → after: `L4-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4-L472) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4-L34)

```diff
-   36047: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => yr,
-       f: () => Sr,
-       g: () => Rr,
-       i: () => Nr
-     });
-     var pr = tr(3834),
-       sr = tr(3837),
-       Kr = tr(1595),
-       Cr = tr(1317),
-       br = tr(1239),
-       kr = tr(1423);
- 
-     function Sr(rr, Lr) {
-       return null === rr ? null : {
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

#### 2. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L37-L43` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L475-L476) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L37-L43)

```diff
-       let {
-         locked: Lr,
-         children: tr
-       } = rr;
-       return Lr ? (0, kr.jsx)(qr, {
-         children: tr
-       }) : tr
+       var oU = DU(UU);
+       return yU(oU)
```

#### 3. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L47-L61` → after: `L480-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L480-L484) · [Before (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L47-L61)

```diff
-       var Lr;
-       let {
-         children: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Cr.z)(), {
-         userContext: sr
-       } = (0, br.b)(), Sr = null !== (Lr = sr.dailyDrop) && void 0 !== Lr && Lr.hidden ? pr("dailyDrop:lockedFromHidden") : pr("dailyDrop:lockedFrom");
-       return (0, kr.jsx)(Kr.i, {
-         tooltipInner: (0, kr.jsx)(kr.Fragment, {
-           children: Sr
-         }),
-         children: tr
-       })
+       if (!yU.o(qU, UU)) {
+         var oU = new Error("Cannot find module '" + UU + "'");
+         throw oU.code = "MODULE_NOT_FOUND", oU
+       }
+       return qU[UU]
```

#### 4. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L64` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L490) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L64)

```diff
-   35802: (rr, Lr, tr) => {
+   41194: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L66` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L492) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L66)

```diff
-       EverythingMenu: () => ay
+       default: () => DU
```

#### 6. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L68-L77` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L494-L495) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L68-L77)

```diff
-     var pr = tr(72),
-       sr = tr(88),
-       Kr = tr(1218),
-       Cr = tr.n(Kr),
-       br = tr(1554),
-       kr = tr(1317),
-       Sr = tr(2423),
-       Rr = tr(1678),
-       Nr = tr(1231),
-       yr = tr(1423);
+     var qU = yU(41202),
+       RU = yU.n(qU);
```

#### 7. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L80-L81` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L498-L500) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L80-L81)

```diff
-       return !!rr.iconElement || !!rr.faIcon
-     }
+       var oU = [],
+         yU = [],
+         qU = null;
```

#### 8. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L83-L104` → after: `L502-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L502-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L502-L522) · [Before (L83-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L83-L104)

```diff
-     function Br(rr) {
-       var Lr;
-       let {
-         items: tr,
-         link: pr,
-         onClick: sr,
-         selectedItemId: Kr,
-         className: Br,
-         padStartsOnTab: ar = !0
-       } = rr;
-       const {
-         t: er
-       } = (0, kr.z)(), Zr = (0, Nr.g)(), vr = [];
-       for (const Cr of tr) {
-         var wr;
-         const rr = vr[vr.length - 1];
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

#### 9. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L106-L165` → after: `L524-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L524-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L524-L554) · [Before (L106-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L106-L165)

```diff
-       const jr = Zr && tr.every(qr);
-       return (0, yr.jsxs)("div", {
-         className: Cr()("MenuSideBarBody", Br),
-         "data-pad-tabs": "2",
-         children: [vr.map(((rr, Lr) => {
-           var tr;
-           return (0, yr.jsxs)("div", {
-             className: "MenuSideBarSection",
-             children: [rr.title && (0, yr.jsx)("div", {
-               className: "MenuSideBarSectionTitle",
-               children: er(rr.title)
-             }), rr.items.map((rr => {
-               var Lr;
-               const tr = qr(rr);
-               return (0, yr.jsxs)("div", {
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

#### 10. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L168-L202` → after: `L572-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L572-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L572-L582) · [Before (L168-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L168-L202)

```diff
-       let {
-         columnRef: Lr,
-         shown: tr = !0,
-         ...sr
-       } = rr;
-       const Kr = (0, pr.useRef)(null),
-         {
-           before: kr,
-           after: Sr
-         } = (0, ar.b)(Kr, "y");
-       return (0, pr.useLayoutEffect)((() => {
-         const rr = Kr.current,
-           Lr = rr.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!Lr || 0 === rr.clientHeight) return;
-         const tr = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
-           pr = rr.getBoundingClientRect(),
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

#### 11. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L204-L205` → after: `L584-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L584-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L584-L589) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L204-L205)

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

#### 12. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L207-L220` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L591-L595) · [Before (L207-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L207-L220)

```diff
-     var Zr = tr(3212),
-       vr = tr(1239),
-       wr = tr(3644),
-       xr = tr(4643),
-       jr = tr(107),
-       gr = tr(2237),
-       cr = tr(3480),
-       lr = tr(3484),
-       fr = tr(1920),
-       ur = tr(1548),
-       Hr = tr(6259),
-       Er = tr(26),
-       Yr = tr(35808);
- 
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
+     })
+   },
+   41279: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L222-L227` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L597-L609) · [Before (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L222-L227)

```diff
-       let {
-         setApplySettingsCallback: Lr
-       } = rr;
-       const {
-         clientEscMenuOptions: tr
-       } = (0, Er.q)(["clientEscMenuOptions"]), [sr, Kr] = (0, pr.useState)(!1), [Cr, br] = (0, pr.useState)(!1), [kr, Sr] = (0, pr.useState)(6400), [Nr, qr] = (0, pr.useState)(3600), [Br, ar] = (0, pr.useState)(!1), [er, Zr] = (0, pr.useState)(!1);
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

#### 14. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L229-L241` → after: `L611-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L611-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L611-L617) · [Before (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L229-L241)

```diff
-       function vr(rr) {
-         const Lr = "screenshot" === rr ? br : Kr;
-         Lr(!0);
-         const tr = Br ? "normals" : er ? "depth" : null;
-         Yr.devTools.downloadScene(rr, {
-           width: kr,
-           height: Nr,
-           colouring: tr
-         }).catch((rr => {
-           console.error("Couldn't download the scene", rr)
-         })).finally((() => {
-           Lr(!1)
-         }))
+     function RU(UU, oU, yU) {
+       if (yU.YG.snU(UU.I5)) {
+         var qU = yU.YG.zRU(UU.I5).mesh;
+         if (qU.metadata) {
+           var RU = oU < UU.qJ;
+           yU.bT.fyU(qU, !RU)
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L346-L360` → after: `L620-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L620-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L620-L629) · [Before (L346-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L346-L360)

```diff
-     var ir = tr(144),
-       nr = tr(1244),
-       Dr = tr(5841),
-       Tr = tr(35814),
-       Jr = tr(4448),
-       Wr = tr(1735),
-       Pr = tr(1407),
-       or = tr(1374),
-       Or = tr(2382),
-       Ar = tr(1716),
-       dr = tr(388),
-       Ir = tr(646),
-       Xr = tr(3489),
-       Mr = tr(3230);
-     const hr = "store:retiredRankEnds";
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

#### 16. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L363-L380` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L632-L681) · [Before (L363-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L363-L380)

```diff
-       let {
-         until: Lr,
-         className: tr
-       } = rr;
-       const {
-         t: pr,
-         selectedLanguage: sr
-       } = (0, kr.z)(), Kr = new Date(Lr).toLocaleDateString((0, kr.m)(sr.code, hr), {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       });
-       return (0, yr.jsx)("span", {
-         className: tr,
-         children: pr(hr, {
-           date: Kr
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

#### 17. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L382-L392` → after: `L683-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L683-L693) · [Before (L382-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L382-L392)

```diff
-     var Gr = tr(4610),
-       Qr = tr(3215),
-       Vr = tr(4480),
-       zr = tr(3217),
-       Ur = tr(1894),
-       rL = tr(4472);
-     const LL = {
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

#### 18. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L395` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L696-L701) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L395)

```diff
-       return null !== Lr && void 0 !== Lr ? Lr : Vr.k[rr]
+       const yU = oU.knU || oU;
+       void 0 === yU.M_?.aLightLevels && (yU.k_("aLightLevels", 4), yU.M_.aLightLevels = (0, DU.l)());
+       const {
+         M_: qU
+       } = oU;
+       !qU || void 0 !== qU.aLightLevels && null !== qU.aLightLevels && qU.aLightLevels !== yU.M_?.aLightLevels || (qU.aLightLevels = (0, DU.l)()), UU.bT.kDU && yU.material && UU.bT.kDU(yU.material)
```

#### 19. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L399-L403` → after: `L705-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L705-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L705-L710) · [Before (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L399-L403)

```diff
-       let {
-         store: tr,
-         managementUrl: pr
-       } = rr;
-       if (!(0, Vr.f)(tr)) return null;
+       const yU = (0, DU.k)(oU);
+       for (const qU of yU) ZU(UU, qU);
+       return yU
+     }
+ 
+     function TU(UU) {
```

#### 20. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L405-L406` → after: `L712-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L712-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L712-L766) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L405-L406)

```diff
-         store: tr,
-         url: tr === Lr || !(0, zr.b)(Lr) ? tL(tr, pr) : null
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

#### 21. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L409-L429` → after: `L769-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L769-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L769-L782) · [Before (L409-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L409-L429)

```diff
-     async function sL() {
-       try {
-         return function(rr) {
-           const Lr = new Map;
-           for (const {
-               store: tr,
-               status: pr,
-               autoRenewStatus: sr,
-               managementUrl: Kr
-             }
-             of Object.values(rr.subscriptions)) !(0, Vr.f)(tr) || (0, Vr.h)(pr) || "willNotRenew" === sr || Lr.has(tr) || Lr.set(tr, tL(tr, Kr));
-           return Array.from(Lr, (rr => {
-             let [Lr, tr] = rr;
-             return {
-               store: Lr,
-               managementUrl: tr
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

#### 22. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L438-L446` → after: `L786-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L786-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L786-L813) · [Before (L438-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L438-L446)

```diff
-     function RL(rr, Lr, tr) {
-       const pr = Ir.p[(0, Ir.l)(Ir.p, Lr)],
-         sr = void 0 === pr ? void 0 : (0, CL.c)(rr.entitlements, pr.entitlementId);
-       return void 0 === sr || null === sr.expiresAt || (0, Vr.c)(sr) <= tr ? null : sr.willRenew && null === sr.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(sr.expiresAt, tr)
-       } : {
-         renews: !1,
-         at: (0, Vr.c)(sr)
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

#### 23. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L449-L454` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L816) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L449-L454)

```diff
-     var NL = tr(4467);
-     const yL = {
-       cancel: !1,
-       resume: !1,
-       manage: !1
-     };
+     var kU = RU().create();
```

#### 24. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L456-L457` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L818-L821) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L456-L457)

```diff
-     function qL(rr) {
-       return rr instanceof KL.e && "storeUnavailable" === rr.code ? (console.warn("Billing: the store didn't take a subscription change:", rr), "store:subscriptionStoreUnavailable") : rr instanceof KL.e && "subscriptionActionUnavailable" === rr.code ? (console.warn("Billing: a su … [truncated]
+     function MU(UU, oU) {
+       var yU = UU.body.Qh,
+         qU = oU.WDU;
+       RU().copy(yU.base, qU), RU().set(yU.vec, oU.width, oU.height, oU.width), RU().add(yU.max, yU.base, yU.vec), ZU(UU, oU, UU.RV)
```
