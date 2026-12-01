# Changed — Bundle Modifications Report (Part 025 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `25 / 77` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 2. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L6)

```diff
-       b: () => AC
+       e: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertex",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     pF(55629), pF(55638);
+     const oF = "defaultUboDeclaration",
+       vF = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L17)

```diff
-   55118: (CC, DC, lC) => {
+   55658: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L19)

```diff
-       d: () => AC
+       b: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L21-L24` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L22-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertexDeclaration",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L30)

```diff
-   65407: (CC, DC, lC) => {
+   55629: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L32` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L33) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L32)

```diff
-       c: () => AC
+       d: () => WF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L34-L37` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L35-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "sceneUboDeclaration",
+       vF = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L43-L45)

```diff
-   65390: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   55830: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       defaultPixelShaderWGSL: () => PF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L47-L51` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L48-L69) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L47-L51)

```diff
-     var oC = lC(42376);
-     lC(55048), lC(55054);
-     const aC = "pbrUboDeclaration",
-       PC = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55629),
+       vF = pF(55638),
+       WF = pF(55646),
+       tF = pF(55836),
+       KF = pF(55841),
+       zF = pF(55847),
+       CF = pF(55686),
+       qF = pF(55658),
+       gF = pF(55851),
+       iF = pF(55860),
+       lF = pF(55869);
+     const sF = "clusteredLightingCompute",
+       ZF = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nviewDirectionW: vec3f,\nvNormal: vec3f,\nlightData: vec4f,\nsliceRange: vec2u,\nglossiness: f32\n)->lightingInfo {var re … [truncated]
+     HF.c.IncludesShadersStoreWGSL[sF] || (HF.c.IncludesShadersStoreWGSL[sF] = ZF);
+     const yF = {
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L55-L102` → after: `L73-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L73-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L73-L112) · [Before (L55-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L55-L102)

```diff
-     }
-   },
-   65388: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       pbrVertexShaderWGSL: () => WC
-     });
-     var oC = lC(42376),
-       aC = lC(55048),
-       PC = lC(55054),
-       AC = lC(65390),
-       KC = lC(55072),
-       LC = lC(55113),
-       vC = lC(55081),
-       bC = lC(65399),
-       cC = lC(55090),
-       hC = lC(55095),
- ... (32 more removed lines; see GitHub link above)
+     };
+     var hF = pF(55873),
+       bF = pF(55877);
+     const OF = "fresnelFunction",
+       YF = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[OF] || (HF.c.IncludesShadersStoreWGSL[OF] = YF);
+     const XF = {
+       name: OF,
+       shader: YF
+     };
+     var QF = pF(55884),
+       mF = pF(55889),
+       IF = pF(55893),
+       MF = pF(55902),
+       TF = pF(55910),
+       LF = pF(55918),
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L4)

```diff
-   55225: (CC, DC, lC) => {
+   55658: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L6)

```diff
-       d: () => AC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertex",
-       PC = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L17)

```diff
-   55125: (CC, DC, lC) => {
+   66081: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L19)

```diff
-       e: () => AC
+       b: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertexDeclaration",
-       PC = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "pbrBRDFFunctions",
+       vF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L30)

```diff
-   55234: (CC, DC, lC) => {
+   55629: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L32)

```diff
-       b: () => AC
+       d: () => WF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L34-L97` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/670.js#L34-L37) · [Before (L34-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/670.js#L34-L97)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertex",
-       PC = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55128: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "fogVertexDeclaration",
-       PC = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
- ... (48 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "sceneUboDeclaration",
+       vF = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4-L8` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L73) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L8)

```diff
-   55225: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
+   55776: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55668: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (54 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L11-L21` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/671.js#L76-L86) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/671.js#L11-L21)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55125: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55705: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L24-L43` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/671.js#L89-L95) · [Before (L24-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/671.js#L24-L43)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55234: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "fogVertex",
-       PC = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
- ... (4 more removed lines; see GitHub link above)
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66088: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L47-L82` → after: `L99-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L99-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/671.js#L99-L199) · [Before (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/671.js#L47-L82)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertexDeclaration",
-       PC = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55151: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (20 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55674: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "instancesDeclaration",
+       vF = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+ ... (85 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L84-L97` → after: `L201-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L201-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/671.js#L201-L223) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/671.js#L84-L97)

```diff
-       skyVertexShaderWGSL: () => kC
-     });
-     var oC = lC(42376),
-       aC = lC(55151),
-       PC = lC(55125),
-       AC = lC(55128),
-       KC = lC(55225),
-       LC = lC(55248),
-       vC = lC(55234);
-     const bC = "skyVertexShader",
-       cC = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
-     oC.d.ShadersStoreWGSL[bC] || (oC.d.ShadersStoreWGSL[bC] = cC);
-     const hC = [aC.c, PC.e, AC.e, KC.d, LC.c, vC.b];
-     for (const QC of hC) oC.d.IncludesShadersStoreWGSL[QC.name] || (oC.d.IncludesShadersStoreWGSL[QC.name] = QC.shader);
+       geometryVertexShaderWGSL: () => bF
+     });
+     var HF = pF(42669),
+       oF = pF(55660),
+       vF = pF(55668),
+       WF = pF(55726),
+       tF = pF(55728),
+       KF = pF(55674),
+       zF = pF(55629),
+       CF = pF(55705),
+       qF = pF(66088),
+       gF = pF(55749),
+       iF = pF(55752),
+       lF = pF(55759),
+       sF = pF(55768),
+       ZF = pF(55776),
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   55349: (CC, DC, lC) => {
+   55776: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L6)

```diff
-       b: () => AC
+       c: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpFragment",
-       PC = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L17` → after: `L17-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L17-L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L17)

```diff
-   55324: (CC, DC, lC) => {
+   55668: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimationDeclaration",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55660: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L21-L25` → after: `L34-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L34-L50) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L21-L25)

```diff
-     var oC = lC(42376);
-     lC(55297);
-     const aC = "bumpFragmentFunctions",
-       PC = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bonesDeclaration",
+       vF = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55768: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bonesVertex",
+       vF = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L31` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L56) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L31)

```diff
-   55318: (CC, DC, lC) => {
+   55803: (FF, jF, pF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L35-L38` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L60-L63) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L35-L38)

```diff
-     var oC = lC(42376);
-     const aC = "bumpFragmentMainFunctions",
-       PC = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L44` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L69) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L44)

```diff
-   55341: (CC, DC, lC) => {
+   55705: (FF, jF, pF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L46` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L71) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L46)

```diff
-       e: () => AC
+       b: () => WF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L48-L51` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L73-L76) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L48-L51)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertexDeclaration",
+       vF = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L57` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L82) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L57)

```diff
-   55332: (CC, DC, lC) => {
+   55812: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L59` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L84) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L59)

```diff
-       e: () => AC
+       d: () => WF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L61-L64` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L86-L89) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L61-L64)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragmentDeclaration",
-       PC = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogVertex",
+       vF = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L70` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L95) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L70)

```diff
-   55257: (CC, DC, lC) => {
+   55711: (FF, jF, pF) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L74-L77` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L99-L102) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L74-L77)

```diff
-     var oC = lC(42376);
-     const aC = "objectIdFunctions",
-       PC = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogVertexDeclaration",
+       vF = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L83` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L108) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L83)

```diff
-   65589: (CC, DC, lC) => {
+   55674: (FF, jF, pF) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L87-L90` → after: `L112-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L112-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L112-L128) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L87-L90)

```diff
-     var oC = lC(42376);
-     const aC = "openpbrDielectricReflectance",
-       PC = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "instancesDeclaration",
+       vF = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55759: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "instancesVertex",
+       vF = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L96` → after: `L134-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L134-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L134-L160) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L96)

```diff
-   65592: (CC, DC, lC) => {
+   55720: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "lightVxUboDeclaration",
+       vF = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55734: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L100-L103` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L164-L167) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L100-L103)

```diff
-     var oC = lC(42376);
-     const aC = "openpbrGeometryInfo",
-       PC = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "logDepthVertex",
+       vF = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L109` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L173) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L109)

```diff
-   65595: (CC, DC, lC) => {
+   55686: (FF, jF, pF) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L111` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L175) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L111)

```diff
-       e: () => AC
+       c: () => WF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L113-L116` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L177-L180) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L113-L116)

```diff
-     var oC = lC(42376);
-     const aC = "openpbrIblFunctions",
-       PC = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "mainUVVaryingDeclaration",
+       vF = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L122` → after: `L186-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L186-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L186-L199) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L122)

```diff
-   65600: (CC, DC, lC) => {
+   55638: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "meshUboDeclaration",
+       vF = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55752: (FF, jF, pF) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L126-L129` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L203-L206) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L126-L129)

```diff
-     var oC = lC(42376);
-     const aC = "openpbrSubsurfaceLayerData",
-       PC = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "morphTargetsVertex",
+       vF = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (var i=0; i<NUM_MORPH_INFLUENCERS; i=i+1) {if (f32(i)>=uniforms.morphTargetCount) {break;}\n#ifdef USE_VERTEX_PULLING\nvertexID=f32(vpVertexIndex)*uniforms.morphTargetTextureInfo.x;\n#else\nvertexID=f32 … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L135` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L212) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L135)

```diff
-   65597: (CC, DC, lC) => {
+   55728: (FF, jF, pF) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L139-L142` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L216-L232) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L139-L142)

```diff
-     var oC = lC(42376);
-     const aC = "openpbrTransmissionLayerData",
-       PC = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "morphTargetsVertexDeclaration",
+       vF = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute position{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute normal{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute tangent{X} : vec3<f32>;\n#endif\n# … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55749: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "morphTargetsVertexGlobal",
+       vF = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nvar vertexID : f32;\n#endif\n#endif\n";
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L148` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L238) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L148)

```diff
-   65430: (CC, DC, lC) => {
+   55726: (FF, jF, pF) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L152-L155` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L242-L245) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L152-L155)

```diff
-     var oC = lC(42376);
-     const aC = "pbrFragmentReflectionDeclaration",
-       PC = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\nvar reflectionSamplerSampler: sampler;var reflectionSampler: texture_cube<f32>;\n#ifdef LODBASEDMICROSFURACE\n#else\nvar reflectionLowSamplerSampler: sampler;var reflectionLowSampler: texture_cube<f32>;var reflectionHighSamp … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "morphTargetsVertexGlobalDeclaration",
+       vF = "#ifdef MORPHTARGETS\nuniform morphTargetInfluences : array<f32,NUM_MORPH_INFLUENCERS>;\n#ifdef MORPHTARGETS_TEXTURE \nuniform morphTargetTextureIndices : array<f32,NUM_MORPH_INFLUENCERS>;uniform morphTargetTextureInfo : vec3<f32>;var morphTargets : texture_2d_array<f3 … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L161` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L251) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L161)

```diff
-   65494: (CC, DC, lC) => {
+   55783: (FF, jF, pF) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L165-L168` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L255-L258) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L165-L168)

```diff
-     var oC = lC(42376);
-     const aC = "pbrIBLFunctions",
-       PC = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfn getLodFromAlphaG(cubeMapDimensionPixels: f32,microsurfaceAverageSlope: f32)->f32 {var microsurfaceAverageSlopeTexels: f32=cubeMapDimensionPixels*microsurfaceAverageSlope;var lod: f32=log2(microsurfaceAverageSlopeTe … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "prePassVertex",
+       vF = "#ifdef PREPASS_DEPTH\nvertexOutputs.vViewPos=(scene.view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvertexOutputs.vNormViewDepth=((scene.view*worldPos).z-uniforms.cameraInfo.x)/(uniforms.cameraInfo.y-uniforms.cameraInfo.x);\n#endif\n#ifdef PREPASS_L … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L174` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L264) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L174)

```diff
-   55299: (CC, DC, lC) => {
+   55677: (FF, jF, pF) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L178-L181` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L268-L271) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L178-L181)

```diff
-     var oC = lC(42376);
-     const aC = "reflectionFunction",
-       PC = "fn computeFixedEquirectangularCoords(worldPos: vec4f,worldNormal: vec3f,direction: vec3f)->vec3f\n{var lon: f32=atan2(direction.z,direction.x);var lat: f32=acos(direction.y);var sphereCoords: vec2f= vec2f(lon,lat)*RECIPROCAL_PI2*2.0;var s: f32=sphereCoords.x*0.5+0.5;v … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "prePassVertexDeclaration",
+       vF = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELO … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L187` → after: `L277-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L277-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L277-L290) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L187)

```diff
-   55297: (CC, DC, lC) => {
+   55693: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "samplerVertexDeclaration",
+       vF = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying v_VARYINGNAME_UV: vec2f;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55789: (FF, jF, pF) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L191-L227` → after: `L294-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L294-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/672.js#L294-L375) · [Before (L191-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/672.js#L191-L227)

```diff
-     var oC = lC(42376);
-     const aC = "samplerFragmentDeclaration",
-       PC = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65610: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       geometryPixelShaderWGSL: () => jC
-     });
-     var oC = lC(42376),
-       aC = lC(55257),
-       PC = lC(55332),
- ... (21 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "samplerVertexImplementation",
+       vF = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (uniforms.v_INFONAME_==0.)\n{vertexOutputs.v_VARYINGNAME_UV= (uniforms._MATRIXNAME_Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\n#ifdef UV2\nelse if (uniforms.v_INFONAME_==1.)\n{vertexOutputs.v_VARYINGNAME_UV= (unifor … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55816: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "shadowsVertex",
+       vF = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\n#ifdef SCENE_UBO\nvertexOutputs.vPositionFromCamera{X}=scene.view*worldPos;\n#else\nvertexOutputs.vPositionFromCamera{X}=uniforms.view*worldPos;\n#endif\n#if SHADOWCSMNUM_CASCADES{X}>0\nvertexOutputs.vPositionFromLight{X}_0=u … [truncated]
+ ... (66 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L4)

```diff
-   55349: (CC, DC, lC) => {
+   55937: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragment",
+       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55926: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L11` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L24) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpFragment",
-       PC = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L17` → after: `L30-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L30-L56) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L17)

```diff
-   55324: (CC, DC, lC) => {
+   55869: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clusteredLightingFunctions",
+       vF = "struct ClusteredLight {vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\nvLightDirection: vec4f,\nvLightFalloff: vec4f,}\nfn getClusteredLight(lightDataTexture: texture_2d<f32>,index: u32)->ClusteredLight {return ClusteredLight(\ntextureLoad(lightData … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55953: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L21-L25` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L60-L63) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L25)

```diff
-     var oC = lC(42376);
-     lC(55297);
-     const aC = "bumpFragmentFunctions",
-       PC = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogFragment",
+       vF = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L31` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L69) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L31)

```diff
-   55318: (CC, DC, lC) => {
+   55935: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L33` → after: `L71-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L71-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L71-L97) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L33)

```diff
-       b: () => AC
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "fogFragmentDeclaration",
+       vF = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55889: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L35-L38` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L99-L102) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L35-L38)

```diff
-     var oC = lC(42376);
-     const aC = "bumpFragmentMainFunctions",
-       PC = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "imageProcessingFunctions",
+       vF = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L44` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L108-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L108-L134) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L44)

```diff
-   55358: (CC, DC, lC) => {
+   55851: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "lightUboDeclaration",
+       vF = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55734: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L48-L51` → after: `L138-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L138-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L138-L154) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L48-L51)

```diff
-     var oC = lC(42376);
-     const aC = "decalFragment",
-       PC = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "logDepthFragment",
+       vF = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55860: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "ltcHelperFunctions",
+       vF = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L57` → after: `L160-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L160-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L160-L212) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L57)

```diff
-   55368: (CC, DC, lC) => {
+   55686: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "mainUVVaryingDeclaration",
+       vF = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55978: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (37 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L61-L64` → after: `L216-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L216-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/673.js#L216-L298) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/673.js#L61-L64)

```diff
-     var oC = lC(42376);
-     const aC = "lightFragment",
-       PC = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "oitDeclaration",
+       vF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55987: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "oitFragment",
+       vF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nvar fragDepth: f32=fragmentInputs.position.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nvar halfFloat: u32=pack2x16float( vec2f(fragDepth));var full: vec2f=unpack2x16float(halfFloat);fragDepth=full.x;\n#endif\nvar fragCoord … [truncated]
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   55341: (CC, DC, lC) => {
+   55937: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L8)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L11)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L17)

```diff
-   55332: (CC, DC, lC) => {
+   55926: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L19)

```diff
-       e: () => AC
+       b: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L21)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L24)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L30)

```diff
-   55384: (CC, DC, lC) => {
+   55972: (FF, jF, pF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L34)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L37)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L43)

```diff
-   55338: (CC, DC, lC) => {
+   55935: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L47)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L50)

```diff
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L56` → after: `L56-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L56-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L56-L161) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L56)

```diff
-   55415: (CC, DC, lC) => {
+   55658: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55889: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+ ... (90 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L58` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L163) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L58)

```diff
-       colorPixelShaderWGSL: () => cC
+       particlesPixelShaderWGSL: () => bF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L60-L69` → after: `L165-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L165-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/674.js#L165-L189) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/674.js#L60-L69)

```diff
-     var oC = lC(42376),
-       aC = lC(55332),
-       PC = lC(55338),
-       AC = lC(55341),
-       KC = lC(55384);
-     const LC = "colorPixelShader",
-       vC = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     oC.d.ShadersStoreWGSL[LC] || (oC.d.ShadersStoreWGSL[LC] = vC);
-     const bC = [aC.e, PC.c, AC.e, KC.e];
-     for (const hC of bC) oC.d.IncludesShadersStoreWGSL[hC.name] || (oC.d.IncludesShadersStoreWGSL[hC.name] = hC.shader);
+     var HF = pF(42669),
+       oF = pF(55836),
+       vF = pF(55841),
+       WF = pF(55926),
+       tF = pF(55889),
+       KF = pF(55734),
+       zF = pF(55658),
+       CF = pF(55893),
+       qF = pF(55935),
+       gF = pF(55937),
+       iF = pF(55964),
+       lF = pF(55972),
+       sF = pF(55978);
+     const ZF = "geometryRenderingFragment",
+       yF = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     HF.c.IncludesShadersStoreWGSL[ZF] || (HF.c.IncludesShadersStoreWGSL[ZF] = yF);
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/675.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/675.js#L4-L6)

```diff
-   55399: (CC, DC, lC) => {
-     function oC(CC) {
-       return Math.floor(CC / 8)
+   55937: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragment",
+       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/675.js#L16-L27) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L10)

```diff
- 
-     function aC(CC) {
-       return 1 << CC % 8
+   },
+   55926: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/675.js#L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/675.js#L13)

```diff
-       OptimizeIndices: () => AC
+       e: () => WF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/675.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/675.js#L15-L30)

```diff
-     class PC {
-       constructor(CC) {
-         this.size = CC, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(CC) {
-         if (CC >= this.size) throw new RangeError("Bit index out of range");
-         const DC = oC(CC),
-           lC = aC(CC);
-         return 0 !== (this._byteArray[DC] & lC)
-       }
-       set(CC, DC) {
-         if (CC >= this.size) throw new RangeError("Bit index out of range");
-         const lC = oC(CC),
-           PC = aC(CC);
-         DC ? this._byteArray[lC] |= PC : this._byteArray[lC] &= ~PC
-       }
+     var HF = pF(42669);
+     const oF = "fogFragment",
+       vF = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L32-L63` → after: `L42-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L42-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/675.js#L42-L121) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/675.js#L32-L63)

```diff
- 
-     function AC(CC) {
-       const DC = [],
-         lC = CC.length / 3;
-       for (let PC = 0; PC < lC; PC++) DC.push([CC[3 * PC], CC[3 * PC + 1], CC[3 * PC + 2]]);
-       const oC = new Map;
-       for (let PC = 0; PC < DC.length; PC++) {
-         const CC = DC[PC];
-         for (const DC of CC) {
-           let CC = oC.get(DC);
-           CC || oC.set(DC, CC = []), CC.push(PC)
-         }
-       }
-       const aC = new PC(lC),
-         AC = [],
-         KC = CC => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   55935: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "fogFragmentDeclaration",
+       vF = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55658: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (64 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4-L5` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L17) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L5)

```diff
-   65043: (CC, DC, lC) => {
-     var oC;
+   55658: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65847: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L7-L11` → after: `L19-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L19-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/676.js#L19-L31) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/676.js#L7-L11)

```diff
-         ShaderLanguage: () => oC
-       }),
-       function(CC) {
-         CC[CC.GLSL = 0] = "GLSL", CC[CC.WGSL = 1] = "WGSL"
-       }(oC || (oC = {}))
+       rgbdDecodePixelShaderWGSL: () => KF
+     });
+     var HF = pF(42669),
+       oF = pF(55658);
+     const vF = "rgbdDecodePixelShader",
+       WF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     HF.c.ShadersStoreWGSL[vF] || (HF.c.ShadersStoreWGSL[vF] = WF);
+     const tF = [oF.b];
+     for (const zF of tF) HF.c.IncludesShadersStoreWGSL[zF.name] || (HF.c.IncludesShadersStoreWGSL[zF.name] = zF.shader);
+     const KF = {
+       name: vF,
+       shader: WF
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/677.js#L4)

```diff
-   65051: (CC, DC, lC) => {
+   55658: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65871: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/677.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/677.js#L6)

```diff
-       postprocessVertexShader: () => AC
+       rgbdEncodePixelShaderWGSL: () => KF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/677.js#L21-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "postprocessVertexShader",
-       PC = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55658);
+     const vF = "rgbdEncodePixelShader",
+       WF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     HF.c.ShadersStoreWGSL[vF] || (HF.c.ShadersStoreWGSL[vF] = WF);
+     const tF = [oF.b];
+     for (const zF of tF) HF.c.IncludesShadersStoreWGSL[zF.name] || (HF.c.IncludesShadersStoreWGSL[zF.name] = zF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L147) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/678.js#L4)

```diff
-   65094: (CC, DC, lC) => {
+   55776: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55668: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L6` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/678.js#L149) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/678.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => KC
+       colorVertexShaderWGSL: () => JF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L30` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/678.js#L151-L170) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L30)

```diff
-     var oC = lC(1312),
-       aC = lC(3221),
-       PC = lC(1700),
-       AC = lC(1431);
- 
-     function KC(CC) {
-       let {
-         onGetSuperRank: DC
-       } = CC;
-       const {
-         t: lC
-       } = (0, oC.E)(), KC = (0, aC.r)(Date.now()), LC = lC(KC.nameKey);
-       return (0, AC.jsxs)("div", {
-         className: "WorldCodeAiOutOfUsage",
-         children: [(0, AC.jsx)("p", {
-           className: "WorldCodeAiOutOfUsageText",
- ... (7 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55660),
+       vF = pF(55668),
+       WF = pF(55705),
+       tF = pF(55711),
+       KF = pF(55674),
+       zF = pF(55759),
+       CF = pF(55768),
+       qF = pF(55776),
+       gF = pF(55803),
+       iF = pF(55812),
+       lF = pF(55822);
+     const sF = "colorVertexShader",
+       ZF = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+     HF.c.ShadersStoreWGSL[sF] || (HF.c.ShadersStoreWGSL[sF] = ZF);
+     const yF = [oF.e, vF.c, WF.b, tF.d, KF.e, zF.b, CF.d, qF.c, gF.b, iF.d, lF.e];
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/679.js#L4-L57) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/679.js#L4)

```diff
-   65113: (CC, DC, lC) => {
+   55796: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpVertex",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55696: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L6` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/679.js#L59) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/679.js#L6)

```diff
-       particlesPixelShader: () => xC
+       pbrVertexShaderWGSL: () => GF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L31` → after: `L61-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L61-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/679.js#L61-L102) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L31)

```diff
-     var oC = lC(42376),
-       aC = lC(54917),
-       PC = lC(54925),
-       AC = lC(55e3),
-       KC = lC(54976),
-       LC = lC(54832),
-       vC = lC(54769),
-       bC = lC(54980),
-       cC = lC(55002),
-       hC = lC(55004),
-       kC = lC(55033),
-       QC = lC(55036);
-     const rC = "geometryRenderingFragment",
-       yC = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
-     oC.d.IncludesShadersStore[rC] || (oC.d.IncludesShadersStore[rC] = yC);
-     const iC = {
- ... (8 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55629),
+       vF = pF(55638),
+       WF = pF(66074),
+       tF = pF(55655),
+       KF = pF(55686),
+       zF = pF(55658),
+       CF = pF(66081),
+       qF = pF(55660),
+       gF = pF(55668),
+       iF = pF(55674),
+       lF = pF(55677),
+       sF = pF(55693),
+       ZF = pF(66088),
+       yF = pF(55696),
+       JF = pF(55705),
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/680.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/680.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/680.js#L4)

```diff
-   65143: (CC, DC, lC) => {
+   55803: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/680.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/680.js#L6)

```diff
-       allocateF64Mat4: () => aC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L11)

```diff
-     var oC = lC(54585);
- 
-     function aC() {
-       return new oC.c(16)
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L13` → after: `L16-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L16-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/680.js#L16-L101) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/680.js#L13)

```diff
-     aC["@@MAT4_STORAGE_F64@@"] = !0
+   },
+   55705: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneVertexDeclaration",
+       vF = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55812: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/681.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/681.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/681.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/681.js#L4)

```diff
-   65145: (CC, DC, lC) => {
+   55803: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55705: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L6-L9` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/681.js#L84) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/681.js#L6-L9)

```diff
-       applyLightFoOffset: () => AC,
-       getFloatingOriginOffset: () => aC,
-       lightFoVersion: () => PC,
-       wrapRenderableForFO: () => KC
+       skyVertexShaderWGSL: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L11-L57` → after: `L86-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/681.js#L86-L100) · [Before (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/681.js#L11-L57)

```diff
-     var oC = lC(54588);
- 
-     function aC(CC) {
-       const DC = CC.camera;
-       if (!DC) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const lC = DC.worldMatrix;
-       return {
-         x: lC[12],
-         y: lC[13],
-         z: lC[14]
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55734),
+       vF = pF(55705),
+       WF = pF(55711),
+       tF = pF(55803),
+       KF = pF(55824),
+       zF = pF(55812);
+     const CF = "skyVertexShader",
+       qF = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
+     HF.c.ShadersStoreWGSL[CF] || (HF.c.ShadersStoreWGSL[CF] = qF);
+     const gF = [oF.c, vF.b, WF.d, tF.b, KF.d, zF.d];
+     for (const lF of gF) HF.c.IncludesShadersStoreWGSL[lF.name] || (HF.c.IncludesShadersStoreWGSL[lF.name] = lF.shader);
+     const iF = {
+       name: CF,
+       shader: qF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/682.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/682.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L4-L19` → after: `L4-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/682.js#L4-L200) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/682.js#L4-L19)

```diff
-   65148: (CC, DC, lC) => {
-     function oC(CC, DC, lC, oC, aC, PC, AC) {
-       const KC = DC,
-         LC = oC,
-         vC = lC;
-       CC[vC + 0] = KC[LC + 0], CC[vC + 1] = KC[LC + 1], CC[vC + 2] = KC[LC + 2], CC[vC + 3] = KC[LC + 3], CC[vC + 4] = KC[LC + 4], CC[vC + 5] = KC[LC + 5], CC[vC + 6] = KC[LC + 6], CC[vC + 7] = KC[LC + 7], CC[vC + 8] = KC[LC + 8], CC[vC + 9] = KC[LC + 9], CC[vC + 10] = KC[LC + 10 … [truncated]
-     }
- 
-     function aC(CC) {
-       return (DC, lC, aC, PC) => {
-         const AC = CC.camera;
-         if (!AC) return void oC(DC, lC, aC, PC, 0, 0, 0);
-         const KC = AC.worldMatrix;
-         oC(DC, lC, aC, PC, KC[12], KC[13], KC[14])
-       }
-     }
+   55946: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpFragment",
+       vF = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55918: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+ ... (181 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L23` → after: `L202-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L202-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/682.js#L202-L231) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L23)

```diff
-       makePackMeshWorld: () => aC,
-       packMat4IntoF32WithOffset: () => oC
-     })
+       geometryPixelShaderWGSL: () => XF
+     });
+     var HF = pF(42669),
+       oF = pF(55836),
+       vF = pF(55926),
+       WF = pF(55910),
+       tF = pF(55877),
+       KF = pF(55918),
+       zF = pF(55658),
+       CF = pF(66103),
+       qF = pF(55629),
+       gF = pF(66081),
+       iF = pF(66244),
+       lF = pF(66168),
+       sF = pF(55884),
+       ZF = pF(66250),
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/683.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/683.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330)

#### 1. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/683.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/683.js#L4-L6)

```diff
-   65154: (CC, DC, lC) => {
-     function oC(CC) {
-       return CC.features.has("timestamp-query")
+   55946: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpFragment",
+       vF = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L32` → after: `L16-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/683.js#L16-L28) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L32)

```diff
- 
-     function aC(CC) {
-       return oC(CC) ? {
-         device: CC,
-         markerPipeline: CC.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: CC.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
-         }),
-         querySet: CC.createQuerySet({
-           type: "timestamp",
-           count: 2
- ... (9 more removed lines; see GitHub link above)
+   },
+   55918: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     pF(55877);
+     const oF = "bumpFragmentFunctions",
+       vF = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L34-L42` → after: `L30-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/683.js#L30-L41) · [Before (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/683.js#L34-L42)

```diff
- 
-     function PC(CC, DC) {
-       const lC = DC.beginComputePass({
-         timestampWrites: {
-           querySet: CC.querySet,
-           beginningOfPassWriteIndex: 0
-         }
-       });
-       lC.setPipeline(CC.markerPipeline), lC.dispatchWorkgroups(1), lC.end()
+   },
+   55910: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpFragmentMainFunctions",
+       vF = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L44-L52` → after: `L43-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/683.js#L43-L54) · [Before (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/683.js#L44-L52)

```diff
- 
-     function AC(CC, DC) {
-       const lC = DC.beginComputePass({
-         timestampWrites: {
-           querySet: CC.querySet,
-           endOfPassWriteIndex: 1
-         }
-       });
-       lC.setPipeline(CC.markerPipeline), lC.dispatchWorkgroups(1), lC.end()
+   },
+   55951: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "decalFragment",
+       vF = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L54-L69` → after: `L56-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/683.js#L56-L67) · [Before (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/683.js#L54-L69)

```diff
- 
-     function KC(CC) {
-       if (CC.inFlight > 3) return;
-       const DC = CC.device,
-         lC = CC.pool.pop() ?? DC.createBuffer({
-           size: 16,
-           usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
-         }),
-         oC = DC.createCommandEncoder();
-       oC.resolveQuerySet(CC.querySet, 0, 2, CC.resolveBuf, 0), oC.copyBufferToBuffer(CC.resolveBuf, 0, lC, 0, 16), DC.queue.submit([oC.finish()]), CC.inFlight++, lC.mapAsync(GPUMapMode.READ).then((() => {
-         const DC = new BigInt64Array(lC.getMappedRange()),
-           oC = Number(DC[1] - DC[0]) / 1e6;
-         oC >= 0 && oC < 5e3 && (CC.lastMs = CC.lastMs > 0 ? .8 * CC.lastMs + .2 * oC : oC), lC.unmap(), CC.pool.push(lC), CC.inFlight--
-       }), (() => {
-         CC.inFlight--
-       }))
+   },
+   55962: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "lightFragment",
+       vF = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/684.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/684.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L4-L7` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/684.js#L4-L14) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/684.js#L4-L7)

```diff
-   65160: (CC, DC, lC) => {
-     function oC(CC, DC) {
-       for (const lC of CC._frameGraph._tasks)
-         if (lC?._config && lC._colorAttachment && (lC._config.rt === DC.scRT || lC._config.rst === DC.scRT)) return lC
+   55937: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragment",
+       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L9-L21` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/684.js#L16-L27) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/684.js#L9-L21)

```diff
- 
-     function aC(CC, DC) {
-       const lC = CC._renderingContexts[CC._renderingContexts.length - 1];
-       if (!lC?._frameGraph) return;
-       const aC = oC(DC, CC);
-       if (!aC) return;
-       if (1 === CC.msaaSamples) return void(aC._config.clr = !1);
-       const PC = aC.enabled;
-       aC._config.clr = !0, aC.enabled = !1, DC._beforeRender.unshift((() => {
-         const DC = oC(lC, CC),
-           AC = DC?._config.rst === CC.scRT && DC._config.rt._colorView;
-         aC.enabled = !!AC && PC, aC._config.clr = !AC, AC && (aC._colorAttachment.view = AC)
-       }))
+   },
+   55926: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L24-L25` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/684.js#L58-L73) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/684.js#L24-L25)

```diff
-       configureSwapchainOverlayScene: () => aC
-     })
+       colorPixelShaderWGSL: () => qF
+     });
+     var HF = pF(42669),
+       oF = pF(55926),
+       vF = pF(55935),
+       WF = pF(55937),
+       tF = pF(55972);
+     const KF = "colorPixelShader",
+       zF = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     HF.c.ShadersStoreWGSL[KF] || (HF.c.ShadersStoreWGSL[KF] = zF);
+     const CF = [oF.b, vF.c, WF.e, tF.e];
+     for (const gF of CF) HF.c.IncludesShadersStoreWGSL[gF.name] || (HF.c.IncludesShadersStoreWGSL[gF.name] = gF.shader);
+     const qF = {
+       name: KF,
+       shader: zF
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/685.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/685.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83)

#### 1. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/685.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/685.js#L4-L8)

```diff
-   65168: (CC, DC, lC) => {
-     lC.d(DC, {
-       createShadowTask: () => PC
-     });
-     var oC = null;
+   55990: (FF, jF, pF) => {
+     function HF(FF) {
+       return Math.floor(FF / 8)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L11` → after: `L10-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/685.js#L10-L30) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/685.js#L11)

```diff
-       return oC?.get(CC)
+       return 1 << FF % 8
+     }
+     pF.d(jF, {
+       OptimizeIndices: () => WF
+     });
+     class vF {
+       constructor(FF) {
+         this.size = FF, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(FF) {
+         if (FF >= this.size) throw new RangeError("Bit index out of range");
+         const jF = HF(FF),
+           pF = oF(FF);
+         return 0 !== (this._byteArray[jF] & pF)
+       }
+       set(FF, jF) {
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L14-L40` → after: `L33-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L33-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/685.js#L33-L57) · [Before (L14-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/685.js#L14-L40)

```diff
-     function PC(CC, DC) {
-       const lC = new Set;
-       0;
-       const oC = {
-         name: "Bc",
-         engine: CC,
-         mr: DC,
-         _passes: [],
-         async _preload() {
-           const CC = [];
-           for (const lC of DC.lights) {
-             const DC = lC.shadowGenerator,
-               oC = DC ? aC(DC) : null;
-             DC?._preloadShadowTask && oC && CC.push(AC(DC, oC))
-           }
-           await Promise.all(CC)
- ... (11 more removed lines; see GitHub link above)
+     function WF(FF) {
+       const jF = [],
+         pF = FF.length / 3;
+       for (let vF = 0; vF < pF; vF++) jF.push([FF[3 * vF], FF[3 * vF + 1], FF[3 * vF + 2]]);
+       const HF = new Map;
+       for (let vF = 0; vF < jF.length; vF++) {
+         const FF = jF[vF];
+         for (const jF of FF) {
+           let FF = HF.get(jF);
+           FF || HF.set(jF, FF = []), FF.push(vF)
+         }
+       }
+       const oF = new vF(pF),
+         WF = [],
+         tF = FF => {
+           const pF = [FF];
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L43-L74` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/685.js#L60-L63) · [Before (L43-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/685.js#L43-L74)

```diff
-         },
-         execute() {
-           let oC = 0;
-           for (const PC of DC.lights) {
-             const AC = PC.shadowGenerator,
-               KC = AC ? aC(AC) : null;
-             if (AC?._ensureShadowTaskState && AC._renderShadowMap && KC && !AC._preloadPending) {
-               lC.add(AC);
-               const aC = AC._shadowTaskState ?? null,
-                 PC = AC._ensureShadowTaskState(CC, DC, KC);
-               if (PC !== aC || PC._recordedVersion !== DC._renderableVersion) {
-                 const CC = DC._renderableVersion;
-                 PC._task.record(), PC._recordedVersion = CC
-               }
-               oC += AC._renderShadowMap(CC, PC)
-             }
- ... (16 more removed lines; see GitHub link above)
+         };
+       for (let vF = 0; vF < pF; vF++) oF.get(vF) || tF(vF);
+       let KF = 0;
+       for (const vF of WF) FF[KF++] = vF[0], FF[KF++] = vF[1], FF[KF++] = vF[2]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/686.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/686.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/686.js#L4-L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/686.js#L4)

```diff
-   65176: (CC, DC, lC) => {
+   65708: (FF, jF, pF) => {
+     var HF;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L6-L289` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/686.js#L7-L11) · [Before (L6-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/686.js#L6-L289)

```diff
-       A: () => vC,
-       B: () => cC,
-       C: () => bC,
-       X: () => hC
-     });
-     var oC = lC(54572),
-       aC = (CC, DC) => CC.order - DC.order;
- 
-     function PC(CC, DC, lC) {
-       CC.pendingDisposers.set(DC, lC)
-     }
- 
-     function AC(CC, DC, lC) {
-       lC && CC.pendingDisposers.get(DC) === lC && CC.pendingDisposers.delete(DC)
-     }
-     var KC = null,
- ... (268 more removed lines; see GitHub link above)
+         ShaderLanguage: () => HF
+       }),
+       function(FF) {
+         FF[FF.GLSL = 0] = "GLSL", FF[FF.WGSL = 1] = "WGSL"
+       }(HF || (HF = {}))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/687.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/687.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/687.js#L4)

```diff
-   65200: (CC, DC, lC) => {
+   65710: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/687.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/687.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => AC
+       postprocessVertexShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/687.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/687.js#L8)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/687.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/687.js#L10-L11)

```diff
-       PC = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+       vF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/688.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/688.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/688.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/688.js#L4)

```diff
-   65216: (CC, DC, lC) => {
+   65747: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/688.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/688.js#L6)

```diff
-       lod3DPixelShader: () => AC
+       WorldCodeAiOutOfUsage: () => tF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L14` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L30) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "lod3DPixelShader",
-       PC = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(1314),
+       oF = pF(1665),
+       vF = pF(2301),
+       WF = pF(1429);
+ 
+     function tF(FF) {
+       let {
+         onGetHyperRank: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, HF.C)();
+       return (0, WF.jsxs)("div", {
+         className: "WorldCodeAiOutOfUsage",
+         children: [(0, WF.jsx)("p", {
+           className: "WorldCodeAiOutOfUsageText",
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/689.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/689.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/689.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/689.js#L4)

```diff
-   65218: (CC, DC, lC) => {
+   65775: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/689.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/689.js#L6)

```diff
-       lodCubePixelShader: () => AC
+       particlesPixelShader: () => hF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L8-L11` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/689.js#L8-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/689.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "lodCubePixelShader",
-       PC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55471),
+       vF = pF(55473),
+       WF = pF(55560),
+       tF = pF(55528),
+       KF = pF(55371),
+       zF = pF(55293),
+       CF = pF(55534),
+       qF = pF(55564),
+       gF = pF(55573),
+       iF = pF(55603),
+       lF = pF(55606);
+     const sF = "geometryRenderingFragment",
+       ZF = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     HF.c.IncludesShadersStore[sF] || (HF.c.IncludesShadersStore[sF] = ZF);
+     const yF = {
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/690.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/690.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/690.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/690.js#L4-L6)

```diff
-   65226: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       lodPixelShader: () => AC
+   65804: (FF, jF, pF) => {
+     pF.d(jF, {
+       allocateF64Mat4: () => oF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/690.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/690.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "lodPixelShader",
-       PC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(55144);
+ 
+     function oF() {
+       return new HF.e(16)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/691.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/691.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/691.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/691.js#L4)

```diff
-   65232: (CC, DC, lC) => {
+   65808: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/691.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/691.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => AC
+       applyLightFoOffset: () => WF,
+       getFloatingOriginOffset: () => oF,
+       lightFoVersion: () => vF,
+       wrapRenderableForFO: () => tF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L8-L14` → after: `L11-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/691.js#L11-L57) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/691.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "lod3DPixelShader",
-       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(55150);
+ 
+     function oF(FF) {
+       const jF = FF.camera;
+       if (!jF) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const pF = jF.worldMatrix;
+       return {
+         x: pF[12],
+         y: pF[13],
+         z: pF[14]
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/692.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/692.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/692.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/692.js#L4)

```diff
-   65239: (CC, DC, lC) => {
+   65812: (FF, jF, pF) => {
+     function HF(FF, jF, pF, HF, oF, vF, WF) {
+       const tF = jF,
+         KF = HF,
+         zF = pF;
+       FF[zF + 0] = tF[KF + 0], FF[zF + 1] = tF[KF + 1], FF[zF + 2] = tF[KF + 2], FF[zF + 3] = tF[KF + 3], FF[zF + 4] = tF[KF + 4], FF[zF + 5] = tF[KF + 5], FF[zF + 6] = tF[KF + 6], FF[zF + 7] = tF[KF + 7], FF[zF + 8] = tF[KF + 8], FF[zF + 9] = tF[KF + 9], FF[zF + 10] = tF[KF + 10 … [truncated]
+     }
+ 
+     function oF(FF) {
+       return (jF, pF, oF, vF) => {
+         const WF = FF.camera;
+         if (!WF) return void HF(jF, pF, oF, vF, 0, 0, 0);
+         const tF = WF.worldMatrix;
+         HF(jF, pF, oF, vF, tF[12], tF[13], tF[14])
+       }
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L6-L15` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/692.js#L21-L23) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/692.js#L6-L15)

```diff
-       lodCubePixelShaderWGSL: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lodCubePixelShader",
-       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
+       makePackMeshWorld: () => oF,
+       packMat4IntoF32WithOffset: () => HF
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/693.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/693.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/693.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/693.js#L4)

```diff
-   65243: (CC, DC, lC) => {
+   65820: (FF, jF, pF) => {
+     function HF(FF) {
+       return FF.features.has("timestamp-query")
+     }
+ 
+     function oF(FF) {
+       return HF(FF) ? {
+         device: FF,
+         markerPipeline: FF.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: FF.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/693.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/693.js#L6-L15)

```diff
-       lodPixelShaderWGSL: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lodPixelShader",
-       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
+       createGpuFrameTimer: () => oF,
+       destroyGpuFrameTimer: () => KF,
+       gpuFrameTimerBegin: () => vF,
+       gpuFrameTimerEnd: () => WF,
+       gpuFrameTimerResolve: () => tF,
+       gpuTimingSupportedFor: () => HF
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/694.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/694.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/694.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/694.js#L4)

```diff
-   65246: (CC, DC, lC) => {
+   65828: (FF, jF, pF) => {
+     function HF(FF, jF) {
+       for (const pF of FF._frameGraph._tasks)
+         if (pF?._config && pF._colorAttachment && (pF._config.rt === jF.scRT || pF._config.rst === jF.scRT)) return pF
+     }
+ 
+     function oF(FF, jF) {
+       const pF = FF._renderingContexts[FF._renderingContexts.length - 1];
+       if (!pF?._frameGraph) return;
+       const oF = HF(jF, FF);
+       if (!oF) return;
+       if (1 === FF.msaaSamples) return void(oF._config.clr = !1);
+       const vF = oF.enabled;
+       oF._config.clr = !0, oF.enabled = !1, jF._beforeRender.unshift((() => {
+         const jF = HF(pF, FF),
+           WF = jF?._config.rst === FF.scRT && jF._config.rt._colorView;
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/694.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/694.js#L6-L15)

```diff
-       passPixelShaderWGSL: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "passPixelShader",
-       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
+       configureSwapchainOverlayScene: () => oF
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/695.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/695.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/695.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/695.js#L4-L6)

```diff
-   65249: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       passPixelShader: () => AC
+   65834: (FF, jF, pF) => {
+     pF.d(jF, {
+       createShadowTask: () => vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/695.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/695.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "passPixelShader",
-       PC = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = null;
+ 
+     function oF(FF) {
+       return HF?.get(FF)
+     }
+ 
+     function vF(FF, jF) {
+       const pF = new Set;
+       0;
+       const HF = {
+         name: "Lq",
+         engine: FF,
+         CZ: jF,
+         _passes: [],
+         async _preload() {
+           const FF = [];
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/696.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/696.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13)

#### 1. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/696.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/696.js#L4)

```diff
-   65257: (CC, DC, lC) => {
+   65836: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/696.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/696.js#L6)

```diff
-       passCubePixelShaderWGSL: () => AC
+       A: () => zF,
+       B: () => qF,
+       C: () => CF,
+       X: () => gF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/696.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/696.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "passCubePixelShader",
-       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(55133),
+       oF = (FF, jF) => FF.order - jF.order;
+ 
+     function vF(FF, jF, pF) {
+       FF.pendingDisposers.set(jF, pF)
+     }
+ 
+     function WF(FF, jF, pF) {
+       pF && FF.pendingDisposers.get(jF) === pF && FF.pendingDisposers.delete(jF)
+     }
+     var tF = null,
+       KF = null;
+ 
+     function zF(FF, jF, pF, HF) {
+       if (!jF || pF.material !== jF) return HF ?? Promise.resolve();
+       const oF = qF(FF, jF._buildGroup, pF);
+ ... (262 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/697.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/697.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/697.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/697.js#L4)

```diff
-   65259: (CC, DC, lC) => {
+   65859: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/697.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/697.js#L6)

```diff
-       passCubePixelShader: () => AC
+       postprocessVertexShaderWGSL: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "passCubePixelShader",
-       PC = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "postprocessVertexShader",
+       vF = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/698.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/698.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/698.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/698.js#L4)

```diff
-   65279: (CC, DC, lC) => {
+   65880: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/698.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/698.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => AC
+       lod3DPixelShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/698.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/698.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "fxaaPixelShader",
-       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "lod3DPixelShader",
+       vF = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/699.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/699.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/699.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/699.js#L4)

```diff
-   65283: (CC, DC, lC) => {
+   65885: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/699.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/699.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => AC
+       lodCubePixelShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/699.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/699.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "fxaaVertexShader",
-       PC = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "lodCubePixelShader",
+       vF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/700.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/700.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/700.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/700.js#L4)

```diff
-   65286: (CC, DC, lC) => {
+   65887: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/700.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/700.js#L6)

```diff
-       fxaaPixelShader: () => AC
+       lodPixelShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/700.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/700.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "fxaaPixelShader",
-       PC = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "lodPixelShader",
+       vF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/701.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/701.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094)

#### 1. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/701.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/701.js#L4)

```diff
-   65295: (CC, DC, lC) => {
+   65893: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/701.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/701.js#L6)

```diff
-       fxaaVertexShader: () => AC
+       lod3DPixelShaderWGSL: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/701.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/701.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "fxaaVertexShader",
-       PC = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "lod3DPixelShader",
+       vF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/702.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/702.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026)

#### 1. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/702.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/702.js#L4-L18)

```diff
-   65301: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     lC(54750), lC(54753);
-     const aC = "pbrUboDeclaration",
-       PC = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65317: (CC, DC, lC) => {
+   65897: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/702.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/702.js#L20)

```diff
-       pbrPixelShader: () => nl
+       lodCubePixelShaderWGSL: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/702.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/702.js#L22-L242)

```diff
-     var oC = lC(42376),
-       aC = lC(54917),
-       PC = lC(54925),
-       AC = lC(54932),
-       KC = lC(54910);
-     const LC = "pbrFragmentDeclaration",
-       vC = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     oC.d.IncludesShadersStore[LC] || (oC.d.IncludesShadersStore[LC] = vC);
-     const bC = {
-       name: LC,
-       shader: vC
-     };
-     var cC = lC(54750),
-       hC = lC(54753),
-       kC = lC(65301),
-       QC = lC(54792),
- ... (205 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "lodCubePixelShader",
+       vF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/703.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/703.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986)

#### 1. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/703.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/703.js#L4-L6)

```diff
-   65315: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   65902: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       lodPixelShaderWGSL: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L195)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65366: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "hdrFilteringFunctions",
-       PC = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "lodPixelShader",
+       vF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/704.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/704.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/704.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/704.js#L4-L6)

```diff
-   65315: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   65908: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       passPixelShaderWGSL: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/704.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/704.js#L8-L115)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65524: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     lC(54750), lC(54753);
-     const aC = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "passPixelShader",
+       vF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/705.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/705.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/705.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/705.js#L4-L18)

```diff
-   65390: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     lC(55048), lC(55054);
-     const aC = "pbrUboDeclaration",
-       PC = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65414: (CC, DC, lC) => {
+   65917: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/705.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/705.js#L20)

```diff
-       pbrPixelShaderWGSL: () => Ql
+       passPixelShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/705.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/705.js#L22-L222)

```diff
-     var oC = lC(42376),
-       aC = lC(55257),
-       PC = lC(55259),
-       AC = lC(55263),
-       KC = lC(55048),
-       LC = lC(55054),
-       vC = lC(65390),
-       bC = lC(55113),
-       cC = lC(65423),
-       hC = lC(55271),
-       kC = lC(55297);
-     const QC = "samplerFragmentAlternateDeclaration",
-       rC = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     oC.d.IncludesShadersStoreWGSL[QC] || (oC.d.IncludesShadersStoreWGSL[QC] = rC);
-     const yC = {
-       name: QC,
- ... (185 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "passPixelShader",
+       vF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/706.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/706.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618)

#### 1. `bundles/preprod.bloxd.io/chunks/js/706.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L6)

```diff
-   65407: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   65924: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       passCubePixelShaderWGSL: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/706.js` (Changed code · before: `L8-L210` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/706.js#L8-L11) · [Before (L8-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/706.js#L8-L210)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65466: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "hdrFilteringFunctions",
-       PC = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
- ... (187 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "passCubePixelShader",
+       vF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/707.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/707.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/707.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/707.js#L4-L6)

```diff
-   65407: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   65932: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       passCubePixelShader: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L88` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/707.js#L8-L11) · [Before (L8-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/707.js#L8-L88)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65582: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     lC(55048), lC(55054);
-     const aC = "openpbrUboDeclaration",
- ... (65 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "passCubePixelShader",
+       vF = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/708.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/708.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/708.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/708.js#L4-L96)

```diff
-   65542: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "openpbrDielectricReflectance",
-       PC = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65546: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
- ... (77 more removed lines; see GitHub link above)
+   65949: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L98` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/708.js#L6) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/708.js#L98)

```diff
-       openpbrPixelShader: () => Kl
+       fxaaPixelShaderWGSL: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L100-L285` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/708.js#L8-L11) · [Before (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/708.js#L100-L285)

```diff
-     var oC = lC(42376),
-       aC = lC(54917),
-       PC = lC(54925),
-       AC = lC(54932),
-       KC = lC(65534),
-       LC = lC(54910);
-     const vC = "openpbrFragmentDeclaration",
-       bC = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     oC.d.IncludesShadersStore[vC] || (oC.d.IncludesShadersStore[vC] = bC);
-     const cC = {
-       name: vC,
-       shader: bC
-     };
-     var hC = lC(54750),
-       kC = lC(54753),
-       QC = lC(65524),
- ... (170 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "fxaaPixelShader",
+       vF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/709.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/709.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/709.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/709.js#L4-L83)

```diff
-   65589: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "openpbrDielectricReflectance",
-       PC = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65592: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
- ... (64 more removed lines; see GitHub link above)
+   65952: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L85` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/709.js#L6) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/709.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => Pl
+       fxaaVertexShaderWGSL: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L87-L266` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/709.js#L8-L11) · [Before (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/709.js#L87-L266)

```diff
-     var oC = lC(42376),
-       aC = lC(55257),
-       PC = lC(55259),
-       AC = lC(55263),
-       KC = lC(55048),
-       LC = lC(55054),
-       vC = lC(65582),
-       bC = lC(55113),
-       cC = lC(65423),
-       hC = lC(55271),
-       kC = lC(55297),
-       QC = lC(65430);
-     const rC = "openpbrFragmentSamplersDeclaration",
-       yC = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     oC.d.IncludesShadersStoreWGSL[rC] || (oC.d.IncludesShadersStoreWGSL[rC] = yC);
-     const iC = {
- ... (164 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "fxaaVertexShader",
+       vF = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/710.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/710.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/710.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/710.js#L4)

```diff
-   65631: (CC, DC, lC) => {
+   65955: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/710.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/710.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => AC
+       fxaaPixelShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/710.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/710.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "textureMergerPixelShader",
-       PC = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fxaaPixelShader",
+       vF = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/711.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/711.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/711.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/711.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/711.js#L4)

```diff
-   65638: (CC, DC, lC) => {
+   65958: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/711.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/711.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/711.js#L6)

```diff
-       textureMergerPixelShader: () => AC
+       fxaaVertexShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/711.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/711.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/711.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "textureMergerPixelShader",
-       PC = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fxaaVertexShader",
+       vF = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/712.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/712.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223)

#### 1. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/712.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/712.js#L4)

```diff
-   65640: (CC, DC, lC) => {
+   65969: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     pF(55276), pF(55279);
+     const oF = "pbrUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65990: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/712.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/712.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => AC
+       pbrPixelShader: () => bp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L8-L11` → after: `L22-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/712.js#L22-L242) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/712.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "proceduralVertexShader",
-       PC = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55471),
+       vF = pF(55473),
+       WF = pF(55480),
+       tF = pF(55465);
+     const KF = "pbrFragmentDeclaration",
+       zF = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     HF.c.IncludesShadersStore[KF] || (HF.c.IncludesShadersStore[KF] = zF);
+     const CF = {
+       name: KF,
+       shader: zF
+     };
+     var qF = pF(55276),
+       gF = pF(55279),
+       iF = pF(65969),
+       lF = pF(55323),
+ ... (205 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/713.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/713.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/713.js` (Changed code · before: `L4-L11` → after: `L4-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2) · [After (L4-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/713.js#L4-L195) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/713.js#L4-L11)

```diff
-   65644: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       proceduralVertexShader: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "proceduralVertexShader",
-       PC = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+   65983: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66032: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+ ... (176 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/714.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/714.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/714.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/714.js#L4)

```diff
-   65657: (CC, DC, lC) => {
+   65983: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66196: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L6` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/714.js#L46) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/714.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => AC
+       openpbrVertexShader: () => jj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L8-L11` → after: `L48-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L48-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/714.js#L48-L115) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/714.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "greasedLinePixelShader",
-       PC = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "sceneVertexDeclaration",
+       vF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     };
+     var tF = pF(55267);
+     const KF = "openpbrVertexDeclaration",
+       zF = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     HF.c.IncludesShadersStore[KF] || (HF.c.IncludesShadersStore[KF] = zF);
+     const CF = {
+       name: KF,
+       shader: zF
+     };
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/715.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/715.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/715.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/715.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/715.js#L4)

```diff
-   65667: (CC, DC, lC) => {
+   66074: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     pF(55629), pF(55638);
+     const oF = "pbrUboDeclaration",
+       vF = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66096: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/715.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9faR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/715.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/715.js#L6)

```diff
-       greasedLinePixelShader: () => AC
+       pbrPixelShaderWGSL: () => lp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/715.js` (Changed code · before: `L8-L11` → after: `L22-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9faR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa) · [After (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/715.js#L22-L222) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/715.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "greasedLinePixelShader",
-       PC = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55836),
+       vF = pF(55841),
+       WF = pF(55847),
+       tF = pF(55629),
+       KF = pF(55638),
+       zF = pF(66074),
+       CF = pF(55686),
+       qF = pF(66098),
+       gF = pF(55851),
+       iF = pF(55877);
+     const lF = "samplerFragmentAlternateDeclaration",
+       sF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     HF.c.IncludesShadersStoreWGSL[lF] || (HF.c.IncludesShadersStoreWGSL[lF] = sF);
+     const ZF = {
+       name: lF,
+ ... (185 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/716.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/716.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449)

#### 1. `bundles/preprod.bloxd.io/chunks/js/716.js` (Changed code · before: `L4-L192` → after: `L4-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449) · [After (L4-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/716.js#L4-L213) · [Before (L4-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/716.js#L4-L192)

```diff
-   65669: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       rebuildScenePbrPipelines: () => KC,
-       rebuildSceneRenderables: () => LC
-     });
-     var oC = lC(54572),
-       aC = (CC, DC) => CC.order - DC.order,
-       PC = 8,
-       AC = CC => LC(CC);
-     async function KC(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await vC(CC, "pbr", DC)
-     }
-     async function LC(CC) {
-       await vC(CC, void 0, !1)
-     }
- ... (173 more removed lines; see GitHub link above)
+   66088: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66148: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (194 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/89.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/89.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/89.js` (Changed code · before: `L4` → after: `L4-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04b) · [After (L4-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/89.js#L4-L194) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/89.js#L4)

```diff
-   39108: (CC, DC, lC) => {
+   10802: (FF, jF) => {
+     jF.e = 8, jF.k = function(FF, jF, pF, HF) {
+       if (!Array.isArray(FF)) return !!FF;
+       jF -= Math.floor(jF), pF -= Math.floor(pF), HF -= Math.floor(HF);
+       for (var oF = 0; oF < FF.length; oF += 6)
+         if (jF >= FF[oF] && jF < FF[oF + 3] && pF >= FF[oF + 1] && pF < FF[oF + 4] && HF >= FF[oF + 2] && HF < FF[oF + 5]) return !0;
+       return !1
+     }, jF.i = function(FF) {
+       for (var jF = [], pF = 0; pF < FF.length; pF++) {
+         var HF = FF[pF];
+         if (2 !== HF.length || 3 !== HF[0].length || 3 !== HF[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var oF = 0; oF < 3; oF++) {
+           var vF = HF[0][oF],
+             WF = HF[1][oF];
+           if (!Number.isInteger(vF) || !Number.isInteger(WF) || vF < 0 || WF > 8 || vF >= WF) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           jF[6 * pF + oF] = vF / 8, jF[6 * pF + oF + 3] = WF / 8
+ ... (175 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/89.js` (Changed code · before: `L9-L10` → after: `L198-L16458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04b) · [After (L198-L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/89.js#L198-L16458) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/89.js#L9-L10)

```diff
-     const oC = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       aC = 48 == lC.j ? ["canAutoStep", "speedMultiplier"] : null
+     const HF = {
+       1: [1, 0],
+       2: [0, -1],
+       3: [-1, 0],
+       4: [0, 1]
+     }
+   },
+   10797: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => cF,
+       f: () => SF,
+       i: () => nF,
+       l: () => GF,
+       n: () => AF,
+       o: () => wF,
+       p: () => UF,
+ ... (16245 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/90.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/90.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L4-L253` → after: `L4-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L4-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/90.js#L4-L524) · [Before (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/90.js#L4-L253)

```diff
-   39117: (CC, DC, lC) => {
-     if (lC.d(DC, {
-         b: () => LC,
-         e: () => aC,
-         f: () => AC,
-         j: () => PC,
-         n: () => xC,
-         q: () => iC
-       }), 48 == lC.j) var oC = lC(39121);
-     const aC = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       PC = ["Blade", "Guard", "Handle"],
-       AC = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (234 more removed lines; see GitHub link above)
+   36065: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => HF
+     });
+     const HF = {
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
+ ... (505 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L255-L340` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/90.js#L526-L527) · [Before (L255-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/90.js#L255-L340)

```diff
-     }
-     const EC = new Map;
- 
-     function xC(CC) {
-       var DC;
-       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC;
-       const oC = "string" === typeof CC ? RC(CC) : CC;
-       if (null === oC) return null;
-       const aC = XC(oC),
-         LC = lC === rC ? EC.get(aC) : void 0;
-       if (void 0 !== LC) return LC;
-       const yC = function(CC, DC) {
-         var lC, oC, aC, LC, rC, yC, iC, RC, EC;
-         const {
-           blade: xC,
-           guard: SC,
- ... (70 more removed lines; see GitHub link above)
+     };
+     for (const oF of Object.values(HF)) oF.msPerRound = 60 / oF.fireRate * 1e3, oF.msPerRoundTouchScreen = void 0 !== oF.fireRateWithHeldTouch ? 60 / oF.fireRateWithHeldTouch * 1e3 : oF.msPerRound, oF.cadenceMs ??= oF.msPerRound, oF.altYVelocityInaccuracy ??= oF.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/91.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/91.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L4-L686` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L4-L11) · [Before (L4-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L4-L686)

```diff
-   39238: (CC, DC, lC) => {
-     var oC = {
-       "./67/67_Atlas.png": 28665,
-       "./67/67_Model.glb": 34816,
-       "./67/67_Reconstructed.glb": 34823,
-       "./67/variations/0_67_default.png": 28669,
-       "./Armour Collector/Armour Collector_Atlas.png": 28672,
-       "./Armour Collector/Armour Collector_Model.glb": 34830,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 34838,
-       "./Armour Collector/variations/0_armour collector_default.png": 28679,
-       "./Bear/BearSaddle_Atlas.png": 28687,
-       "./Bear/Bear_Atlas.png": 28692,
-       "./Bear/Bear_Model.glb": 34840,
-       "./Bear/variations/0_bear_default.png": 28699,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28704,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 34845,
- ... (667 more removed lines; see GitHub link above)
+   39377: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF,
+       f: () => KF,
+       j: () => zF,
+       k: () => CF,
+       n: () => tF,
+       q: () => ZF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L688-L693` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L13-L16) · [Before (L688-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L688-L693)

```diff
-     var oC = lC(393),
-       aC = lC.n(oC),
-       PC = lC(39569),
-       AC = lC(39384),
-       KC = lC(40434),
-       LC = lC(39593);
+     var HF = pF(362),
+       oF = pF(640),
+       vF = pF(368);
+     const WF = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L696-L707` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L19) · [Before (L696-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L696-L707)

```diff
-       const lC = DC.xLC || DC;
-       void 0 === lC.vW?.aLightLevels && (lC.oW("aLightLevels", 4), lC.vW.aLightLevels = (0, PC.m)());
-       const {
-         vW: oC
-       } = DC;
-       !oC || void 0 !== oC.aLightLevels && null !== oC.aLightLevels && oC.aLightLevels !== lC.vW?.aLightLevels || (oC.aLightLevels = (0, PC.m)()), CC.wc.EoC && lC.material && CC.wc.EoC(lC.material)
-     }
- 
-     function bC(CC, DC) {
-       const lC = (0, PC.j)(DC);
-       for (const oC of lC) vC(CC, oC);
-       return lC
+       return "" === jF ? FF : `${FF} ${jF}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L710-L783` → after: `L22-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L22-L27) · [Before (L710-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L710-L783)

```diff
-     function cC(CC) {
-       return {
-         name: "mesh",
-         order: 100,
-         state: {
-           iH: null,
-           vaC: null,
-           mesh: null,
-           offset: null,
-           zLC: null,
-           zr: !1,
-           YLC: !0,
-           NLC: !0,
-           pLC: null,
-           CvC: null,
-           DvC: -1
- ... (58 more removed lines; see GitHub link above)
+     function KF(FF, jF, pF, oF) {
+       const vF = FF.replace((0, HF.He)(jF.material), (0, HF.He)(pF));
+       if (jF.kind === oF || "" === jF.kind) return vF;
+       const WF = (0, HF.He)(jF.kind);
+       if (!vF.includes(WF)) throw new Error(`Cannot name assets for "${tF(pF,oF)}": "${vF}" has no "${WF}" to replace`);
+       return vF.replace(WF, (0, HF.He)(oF))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L787-L827` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L31-L34) · [Before (L787-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L787-L827)

```diff
-       return {
-         name: "physics",
-         order: 40,
-         state: new PC,
-         bZ: function(DC, lC) {
-           lC.sh = CC, lC.WC = null, lC.body = CC.physics.Jh(), LC(lC, CC.iZ.v_(lC.UH))
-         },
-         VJ: function(DC, lC) {
-           if (CC.iZ.hasPosition(lC.UH)) {
-             var oC = CC.iZ.v_(lC.UH);
-             bC(lC, oC), cC(lC, oC, 0, !1)
-           }
-           CC.physics.Oh(lC.body)
-         },
-         system: function(DC, lC) {
-           for (var oC = 0; oC < lC.length; oC++) {
- ... (25 more removed lines; see GitHub link above)
+       return FF.creativeKinds ? FF.creativeKinds.flatMap((jF => FF.materials.map((FF => tF(FF, jF))))) : FF.materials.flatMap((jF => FF.kinds.filter((jF => {
+         var pF;
+         return !(null !== (pF = FF.hiddenKinds) && void 0 !== pF && pF.includes(jF))
+       })).map((FF => tF(jF, FF)))))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L831-L852` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L38) · [Before (L831-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L831-L852)

```diff
-       var lC = CC.body.Rh.base,
-         oC = DC.width / 2,
-         aC = DC.IlC;
-       aC[0] = lC[0] + oC, aC[1] = lC[1], aC[2] = lC[2] + oC
-     }
- 
-     function cC(CC, DC, lC, oC) {
-       var PC = CC.body.Zy;
-       aC().ek(KC, DC.IlC, PC, lC), oC && aC().lerp(KC, DC.q_, KC, .3), aC().copy(DC.q_, KC)
-     }
-   },
-   40321: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       PositionState: () => aC,
-       default: () => PC,
-       vvC: () => AC
- ... (6 more removed lines; see GitHub link above)
+       return FF.flatMap((FF => FF.kinds.includes(jF) ? FF.materials.map((FF => tF(FF, jF))) : []))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L854-L872` → after: `L40-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L40-L52) · [Before (L854-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L854-L872)

```diff
- 
-     function PC(CC) {
-       return {
-         name: "position",
-         order: 41,
-         state: new aC,
-         bZ: function(DC, lC) {
-           var aC = [0, 0, 0];
-           lC.position && oC.copy(aC, lC.position), lC.position = aC, lC.IlC = oC.create(), lC.q_ = oC.create(), lC.KaC = new Float32Array(6), CC.glC(lC.position, null, lC.IlC), oC.copy(lC.q_, lC.IlC), AC(lC)
-         },
-         VJ: null,
-         system: function(DC, lC) {
-           for (var oC = 0; oC < lC.length; oC++) {
-             var aC = lC[oC],
-               PC = aC.fh ?? CC.fh,
-               KC = aC.position,
- ... (3 more removed lines; see GitHub link above)
+     const qF = {
+       name: "diamondVariants",
+       materials: vF.n,
+       kinds: vF.k.map((FF => FF.trimStart())),
+       inheritsFrom: FF => ({
+         material: "Diamond",
+         kind: FF
+       }),
+       hiddenKinds: ["Crossbow Charged"],
+       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
+       description: (FF, jF) => {
+         if ("Fragment" === jF) return {
+           translationKey: "Magmasteel" === FF ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L875` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L55) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L875)

```diff
-     }
+     };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L888-L965` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L59) · [Before (L888-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L888-L965)

```diff
-         name: DC,
-         order: 99,
-         state: {
-           time: 100.1
-         },
-         bZ: null,
-         VJ: null,
-         system: function(lC, oC) {
-           for (var aC = 0; aC < oC.length; aC++) {
-             var PC = oC[aC];
-             PC.time -= lC, PC.time < 0 && CC.iZ.WH(PC.UH, DC)
-           }
-         }
-       }
-     }
-     lC.r(DC), lC.d(DC, {
- ... (62 more removed lines; see GitHub link above)
+         translationKey: `item:${(0,HF.De)(FF)}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L999-L1018` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L63-L70) · [Before (L999-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L999-L1018)

```diff
-       physics: {
-         oc: lC(40325),
-         server: !0
-       },
-       position: {
-         oc: lC(40321),
-         server: !0
-       },
-       Bc: {},
-       bvC: {
-         oc: lC(40329),
-         server: !0
-       },
-       collideEntities: {
-         oc: lC(40338),
-         server: !0
- ... (4 more removed lines; see GitHub link above)
+         name: "decorativeArmour",
+         materials: vF.d,
+         kinds: oF.b,
+         inheritsFrom: FF => ({
+           material: "Diamond",
+           kind: FF
+         }),
+         displayName: gF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1020-L1023` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L72-L82) · [Before (L1020-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1020-L1023)

```diff
-       PlC: {},
-       pB: {
-         oc: lC(40408),
-         server: !0
+       lF = {
+         name: "keys",
+         materials: ["Wooden", "Stone", "Iron", "Gold", "Diamond"],
+         kinds: ["Key"],
+         metadata: () => ({
+           type: "Item",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         }),
+         displayName: gF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1025-L1119` → after: `L84-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L84-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L84-L96) · [Before (L1025-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1025-L1119)

```diff
-       mesh: {}
-     };
-     class yC extends(aC()) {
-       constructor(CC, DC) {
-         super(), this.sh = CC, this.opts = Object.assign({}, QC, DC), this.names = {}, this.kvC({
-           Bc: lC(40417),
-           PlC: lC(40423),
-           mesh: lC(40431)
-         }), this.wZ = new cC(this), this.QvC()
-       }
-       kvC(CC) {
-         var DC = {
-           Bc: this.opts.hvC
-         };
-         const lC = {
-           ...rC
- ... (79 more removed lines; see GitHub link above)
+       sF = {
+         Staff: "Club",
+         Shard: "Fragment"
+       },
+       ZF = [qF, iF, {
+         name: "elemental",
+         materials: vF.o,
+         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...oF.b],
+         inheritsFrom: FF => {
+           var jF;
+           return {
+             material: "Diamond",
+             kind: null !== (jF = sF[FF]) && void 0 !== jF ? jF : FF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1121-L1159` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L98-L103) · [Before (L1121-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1121-L1159)

```diff
-         }
-         return !1
-       }
-       xvC(CC, DC) {
-         for (var lC = this.sh.fh, oC = XC, aC = 0; aC < 3; aC++) oC[aC] = CC.base[aC] - lC[aC], oC[aC + 3] = CC.max[aC] - lC[aC];
-         var PC = [];
-         if (DC)
-           for (var AC of this.ZH(DC)) {
-             var KC = this.v_(AC.UH);
-             KC && RC(oC, KC.KaC) && PC.push(AC.UH)
-           } else
-             for (var LC = this.ZH(this.names.position), vC = 0; vC < LC.length; vC++) RC(oC, LC[vC].KaC) && PC.push(LC[vC].UH);
-         return PC
-       }
-       add() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
- ... (23 more removed lines; see GitHub link above)
+         },
+         hiddenKinds: ["Crossbow Charged"],
+         displayName: gF,
+         description: (FF, jF) => {
+           if ("Shard" === jF) return {
+             translationKey: "Sanguine" === FF || "Astral" === FF ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1162-L1181` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L106) · [Before (L1162-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1162-L1181)

```diff
-         return oC && (aC || (aC = AC().create()), this.IH(vC, this.names.mesh, {
-           mesh: oC,
-           offset: aC
-         })), KC && this.IH(vC, this.names.Bc, {
-           size: DC
-         }), vC
-       }
-     }
- 
-     function iC(CC, DC, lC, oC, aC) {
-       var PC = CC[DC] + lC,
-         AC = CC[DC] + oC;
-       Math.abs(PC - Math.round(PC)) < .002 && (CC[DC] += .002), Math.abs(AC - Math.round(AC)) < .001 && (CC[DC] -= .001)
-     }
-     const XC = [0, 0, 0, 0, 0, 0];
- 
- ... (4 more removed lines; see GitHub link above)
+       }, lF]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1183` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L108) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1183)

```diff
-   39472: (CC, DC, lC) => {
+   39362: (FF, jF, pF) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1185-L1189` → after: `L110-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L110-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L110-L113) · [Before (L1185-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1185-L1189)

```diff
-       e: () => aD,
-       f: () => bD,
-       h: () => CD,
-       i: () => lD,
-       j: () => gC,
+       b: () => gF,
+       d: () => DF,
+       g: () => hF,
+       k: () => RF,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1191-L1196` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L115-L116) · [Before (L1191-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1191-L1196)

```diff
-       q: () => NC,
-       r: () => GC,
-       v: () => YC,
-       x: () => cD,
-       y: () => pC,
-       B: () => DD
+       o: () => mF,
+       r: () => OF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1198-L1566` → after: `L118-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L118-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L118-L2568) · [Before (L1198-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1198-L1566)

```diff
-     lC(393), lC(4133);
-     var oC = lC(39477),
-       aC = lC(39136),
-       PC = lC(39486),
-       AC = lC(39569),
-       KC = lC(39425),
-       LC = lC(39466),
-       vC = lC(39437),
-       bC = lC(39576);
-     class cC {
-       constructor() {
-         this.pending = []
-       }
-       get size() {
-         return this.pending.length
-       }
- ... (353 more removed lines; see GitHub link above)
+     var HF = pF(362),
+       oF = pF(10849),
+       vF = pF(5619),
+       WF = pF(10797),
+       tF = pF(10816),
+       KF = pF(39370),
+       zF = pF(39377),
+       CF = pF(39379),
+       qF = pF(39384);
+     const gF = 16,
+       iF = {
+         comboWindowMs: 800,
+         comboMultipliers: [.5, 2 / 3, 5 / 6, 1],
+         backstabAngle: 2 * Math.PI / 3
+       },
+       lF = {
+ ... (2435 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L1568-L2402` → after: `L2570-L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L2570-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L2570-L2620) · [Before (L1568-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L1568-L2402)

```diff
-         }
-       }
-       get babylon() {
-         if ((0, KC.g)(this.mesh)) throw new Error(`${this.mesh.name}: a handle has no Babylon buffers`);
-         return this.mesh
-       }
-       arrayOf(CC) {
-         return CC === nC ? this.batch.matrices : this.batch.attributes
-       }
-       elementStart(CC, DC) {
-         return CC * (DC === nC ? this.strides[nC] : this.batch.rowStride) + this.baseOffsets[DC]
-       }
-       registerThinInstance(CC) {
-         if (void 0 !== this.idToIndex[CC]) throw new Error(`ThinInstanceMeshVariation.registerThinInstance: ${CC} already registered`);
-         this.batch.count >= this.batch.mc && this.resize(2 * this.batch.mc);
-         const DC = this.batch.count++;
- ... (819 more removed lines; see GitHub link above)
+         },
+         "Reinforced Ball": {
+           displayName: {
+             translationKey: "item:reinforcedBall"
+           },
+           type: "Item",
+           textureInfo: "reinforced_ball",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:reinforcedBallDescription"
+           }
+         },
+         "Frag Grenade": {
+           displayName: {
+ ... (35 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L2404-L2476` → after: `L2622-L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L2622-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L2622-L2633) · [Before (L2404-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L2404-L2476)

```diff
-         } finally {
-           lC.indicesWithThinObjects.delete(DC), oC.attachedThinObjectIds.length = 0, this.updateAttachmentReach(lC)
-         }
-       }
-       disposeAllThinObjects(CC, DC) {
-         const lC = this.getObjectData(CC),
-           oC = this.naC(CC, DC);
-         try {
-           this.disposeAllThinObjectsInternal(oC)
-         } finally {
-           lC.indicesWithThinObjects.delete(DC), oC.attachedThinObjectIds.length = 0, this.updateAttachmentReach(lC)
-         }
-       }
-       attachTransformNode(CC, DC, lC) {
-         const oC = this.getObjectData(DC),
-           aC = this.getObjectNode(oC, lC);
- ... (57 more removed lines; see GitHub link above)
+         },
+         "Moonstone Orb": {
+           displayName: {
+             translationKey: "item:moonstoneOrb"
+           },
+           type: "Item",
+           textureInfo: "moonstone_orb",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:moonstoneOrbDescription"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L2478-L2484` → after: `L2635-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L2635-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L2635-L3063) · [Before (L2478-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L2478-L2484)

```diff
-           const KC = this.types[PC.type].typeNodes;
-           for (let lC = 0; lC < KC.length; lC++) {
-             const AC = PC.nodes[lC];
-             if (AC.baC && null !== AC.thinInstanceId) {
-               const PC = KC[lC];
-               this.pickInstance(aC, PC.thinMeshIndex, AC.thinInstanceId, AC, CC, DC, oC)
-             }
+         },
+         Fireball: {
+           displayName: {
+             translationKey: "item:fireball"
+           },
+           type: "Item",
+           textureInfo: "fireball",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:fireballDescription"
+           },
+           secondaryDamage: 13
+         },
+         "Bouncy Bomb": {
+ ... (413 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L2486-L3093` → after: `L3065-L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3065-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3065-L3077) · [Before (L2486-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L2486-L3093)

```diff
-         }
-         if (-1 === oC.thinMeshIndex || -1 === oC.thinInstanceId) return null;
-         const aC = this.thinMeshes[oC.thinMeshIndex],
-           PC = this.getEntityId(oC.iH);
-         return {
-           result: {
-             distance: Math.sqrt(oC.sqrDistance),
-             pickedPoint: oC.position,
-             pickedMesh: aC.getMesh(oC.thinInstanceId)
-           },
-           eId: PC
-         }
-       }
-       defineType(CC, DC, lC, oC, aC, PC, AC, KC) {
-         if (!CC) throw new Error(`Falsy type name: ${CC}`);
-         if (this.hasType(CC)) throw new Error(`Type ${CC} already defined`);
- ... (592 more removed lines; see GitHub link above)
+         }),
+         "Chunk Map": {
+           displayName: "Chunk Map",
+           type: "Item",
+           textureInfo: "chunk_map",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0,
+           description: "Drop into any locked chunk to instantly unlock it."
+         },
+         Bread: {
+           displayName: {
+             translationKey: "item:bread"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L3095-L4342` → after: `L3079-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3079-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3079-L3092) · [Before (L3095-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L3095-L4342)

```diff
-           QLC: this.bLC.QLC
-         }), this.ar && this.ar.attach(this)
-       }
-       br() {
-         return this.FvC
-       }
-       CLC(CC, DC) {
-         this.engine = this.ar?.xoC || this.bLC.oaC(CC, DC), this.ar || (CC.addEventListener("webglcontextlost", (DC => {
-           DC.preventDefault();
-           const lC = function(CC, DC, lC) {
-             const oC = {
-                 timestamp: (new Date).toISOString(),
-                 userAgent: navigator.userAgent,
-                 YvC: lC,
-                 wh: `${DC.width}x${DC.height}`,
-                 devicePixelRatio: window.devicePixelRatio,
- ... (1232 more removed lines; see GitHub link above)
+           type: "Chargeable",
+           textureInfo: "bread",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           eatable: !0,
+           chargeSound: "eat1",
+           eatHealAmt: 24,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 950,
+           rootMetaDesc: "Bread|meta|charging1"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L4344-L5430` → after: `L3094-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3094-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3094-L3112) · [Before (L4344-L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L4344-L5430)

```diff
-         children: "+"
-       })
-     }
- 
-     function RC(CC, DC) {
-       return CC / DC + "px"
-     }
- 
-     function EC(CC, DC, lC, oC) {
-       return {
-         ...wC(CC, DC, lC),
-         width: RC(CC.w, lC),
-         height: RC(CC.h, lC),
-         background: oC
-       }
-     }
- ... (1071 more removed lines; see GitHub link above)
+         "Bowl of Rice": {
+           displayName: {
+             translationKey: "item:bowlOfRice"
+           },
+           type: "Chargeable",
+           textureInfo: "bowl_of_rice",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           eatable: !0,
+           afterEatenItem: "Bowl",
+           chargeSound: "eat1",
+           eatHealAmt: 26,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L5432-L5434` → after: `L3114-L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3114-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3114-L3131) · [Before (L5432-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L5432-L5434)

```diff
-         "Ice Bridge": {
-           block: "Melting Ice",
-           makeGetPositions: SC
+         Apple: {
+           displayName: {
+             translationKey: "item:apple"
+           },
+           type: "Chargeable",
+           textureInfo: "apple",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           eatable: !0,
+           chargeSound: "eat1",
+           eatHealAmt: 12,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+           chargeStages: 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L5436-L5438` → after: `L3133-L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3133-L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3133-L3149) · [Before (L5436-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L5436-L5438)

```diff
-         "Maple Planks Bridge": {
-           block: "Maple Wood Planks",
-           makeGetPositions: SC
+         Plum: {
+           displayName: {
+             translationKey: "item:plum"
+           },
+           type: "Chargeable",
+           textureInfo: "plum",
+           weight: 1,
+           heldItemScale: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           stackable: !0,
+           description: {
+             translationKey: "item:plumDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 750,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L5440-L5442` → after: `L3151-L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3151-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3151-L3163) · [Before (L5440-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L5440-L5442)

```diff
-         "Messy Stone Bridge": {
-           block: "Messy Stone",
-           makeGetPositions: SC
+         Coconut: {
+           displayName: {
+             translationKey: "item:coconut"
+           },
+           type: "Item",
+           textureInfo: "coconut",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:coconutDescription"
+           },
+           secondaryDamage: 5
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L5444-L40470` → after: `L3165-L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L3165-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L3165-L5414) · [Before (L5444-L40470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L5444-L40470)

```diff
-         ...LC.Tc.reduce(((CC, DC) => (CC[`${DC} Popup Tower`] = {
-           block: `${DC} Wool`,
-           makeGetPositions: BC
-         }, CC)), {})
-       },
-       ZC = Object.fromEntries(Object.entries(sC).map((CC => {
-         let [DC, {
-           block: lC,
-           makeGetPositions: oC
-         }] = CC;
-         return [DC, {
-           block: lC,
-           getPositions: oC(lC)
-         }]
-       }))),
-       UC = ["Updraft", "Snowdash", ...Object.keys(ZC)];
- ... (35011 more removed lines; see GitHub link above)
+         "Cracked Coconut": {
+           displayName: {
+             translationKey: "item:crackedCoconut"
+           },
+           type: "Chargeable",
+           textureInfo: "cracked_coconut",
+           weight: 1,
+           heldItemScale: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           stackable: !0,
+           description: {
+             translationKey: "item:crackedCoconutDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 750,
+ ... (2234 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40473-L40488` → after: `L5417-L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L5417-L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L5417-L5470) · [Before (L40473-L40488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40473-L40488)

```diff
-         [oC.d.SPEED]: {
-           fluidSpeedMultiplier: 60,
-           airSpeedMultiplier: 56,
-           movementForceMultiplier: .07,
-           steering: {
-             turnRate: 1.6,
-             corneringSpeedDamping: .2,
-             gripStrength: 4.5,
-             gripInFluid: !0
-           },
-           horizontalBounciness: .2,
-           fluidDragVertical: 1,
-           fluidSkip: {
-             minSpeed: 11,
-             launchSpeedFraction: .4,
-             launchApproachRate: 25
+         "Ice Bridge": {
+           displayName: {
+             translationKey: "item:iceBridge"
+           },
+           type: "Item",
+           textureInfo: "ice_bridge",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:iceBridgeDescription"
+           },
+           bridgeLength: gF
+         },
+         "Maple Planks Bridge": {
+           displayName: {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40490-L40586` → after: `L5472-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L5472-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L5472-L7401) · [Before (L40490-L40586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40490-L40586)

```diff
-         }
-       },
-       LC = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       vC = {
-         MA: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
- ... (81 more removed lines; see GitHub link above)
+         }),
+         ...(0, tF.J)((FF => `INTERNAL_MESH_${FF} Balloon`), {
+           textureInfo: FF => `${(0,HF.He)(FF)}_balloon`,
+           heldItemGlb: FF => `${FF} Balloon`,
+           type: "Item",
+           weight: 1,
+           heldItemScale: 4,
+           stackable: !1
+         }),
+         ...(0, tF.J)((FF => `${FF} Popup Tower`), {
+           displayName: FF => ({
+             translationKey: `item:${(0,HF.De)(FF)}PopupTower`
+           }),
+           textureInfo: FF => `${(0,HF.He)(FF)}_popup_tower`,
+           type: "Item",
+           weight: 1,
+ ... (1914 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40588-L40593` → after: `L7403-L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L7403-L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L7403-L7415) · [Before (L40588-L40593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40588-L40593)

```diff
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .0125,
-           maxIntensity: .25,
-           durationMs: 250
+         "Blinding Pebble": {
+           displayName: {
+             translationKey: "item:blindingPebble"
+           },
+           type: "Item",
+           textureInfo: "blinding_pebble",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:blindingPebbleDescription"
+           },
+           secondaryDamage: 15
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40595-L40664` → after: `L7417-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L7417-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L7417-L7563) · [Before (L40595-L40664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40595-L40664)

```diff
-         speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block",  … [truncated]
-       },
-       [oC.g.GOLD_MINING_DRILL]: hC("Gold Mining Drill", 5),
-       [oC.g.IRON_MINING_DRILL]: hC("Iron Mining Drill", 4),
-       [oC.g.DIAMOND_MINING_DRILL]: hC("Diamond Mining Drill", 6),
-       [oC.g.MOONSTONE_MINING_DRILL]: hC("Moonstone Mining Drill", 7),
-       [oC.g.ARMORED_CAR]: {
-         MA: 4.5,
-         gravityMultiplier: 4,
-         jumpMultiplier: 2.5,
-         speedMultiplier: 9,
-         fluidSpeedMultiplier: .4 / 9,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Armored Car"
- ... (54 more removed lines; see GitHub link above)
+         "Sheep's Milk": {
+           displayName: {
+             translationKey: "item:sheepsMilk"
+           },
+           type: "Chargeable",
+           textureInfo: "sheeps_milk",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:sheepsMilkDescription"
+           },
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "drink",
+           chargeTime: 500,
+ ... (131 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40666-L40667` → after: `L7565-L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L7565-L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L7565-L7577) · [Before (L40666-L40667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40666-L40667)

```diff
-         [oC.i.GOLD]: {
-           airborneMovement: QC(21)
+         Poop: {
+           displayName: {
+             translationKey: "item:poop"
+           },
+           type: "Item",
+           textureInfo: "poop",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:poopDescription"
+           },
+           secondaryDamage: 1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40669-L40748` → after: `L7579-L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L7579-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L7579-L8512) · [Before (L40669-L40748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40669-L40748)

```diff
-         [oC.i.DIAMOND]: {
-           airborneMovement: QC(25)
-         }
-       },
-       iC = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...RC("Red"),
-         airborneMode: {
-           activeMovementType: oC.j.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
-         },
-         airborneMovement: {
-           model: "heading"
-         },
- ... (64 more removed lines; see GitHub link above)
+         Fertiliser: {
+           displayName: {
+             translationKey: "item:fertiliser"
+           },
+           type: "Item",
+           textureInfo: "fertiliser",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:fertiliserDescription"
+           }
+         },
+         Medkit: {
+           displayName: {
+             translationKey: "item:medkit"
+ ... (918 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40750-L40763` → after: `L8514-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L8514-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L8514-L8599) · [Before (L40750-L40763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40750-L40763)

```diff
-         }
-         this.tierSettings = {
-           ...lC
-         };
-         const oC = {},
-           PC = {};
-         for (const aC in this.baseSettings) {
-           const CC = this.baseSettings[aC];
-           if ("number" !== typeof CC) continue;
-           let DC = CC,
-             lC = CC;
-           for (const oC in this.tierSettings) {
-             const CC = this.tierSettings[oC][aC];
-             "number" === typeof CC && (CC > lC && (lC = CC), CC < DC && (DC = CC))
+         },
+         "Common Lottery Ticket": {
+           displayName: [{
+             str: "Common Lottery Ticket",
+             style: {
+               color: "#4d4d4d"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
+         },
+ ... (70 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40765-L40783` → after: `L8601-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L8601-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L8601-L8611) · [Before (L40765-L40783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40765-L40783)

```diff
-           oC[aC] = DC, PC[aC] = lC
-         }
-         this.minSettings = {
-           ...oC
-         }, this.maxSettings = {
-           ...PC
-         };
-         const AC = this.buildTierLookups((CC => CC.speedMultiplierByBlock), uC),
-           KC = this.buildTierLookups((CC => CC.canAutoStepByBlock), jC);
-         this.baseBlockLookups = {
-           speedMultiplier: AC.base,
-           canAutoStep: KC.base
-         };
-         const LC = {};
-         for (const aC in this.tierSettings) {
-           const CC = Number(aC);
- ... (3 more removed lines; see GitHub link above)
+         }),
+         ...(0, KF.l)("Gold Clock", "clock_gold", {
+           displayName: {
+             translationKey: "item:goldClock"
+           },
+           type: "Item",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:clockDescription"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40786-L40836` → after: `L8779-L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L8779-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L8779-L8815) · [Before (L40786-L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40786-L40836)

```diff
-         this.tierBlockLookups = LC
-       }
-       getAllSettingsForTier(CC) {
-         return null === CC ? this.baseSettings : this.tierSettings[CC]
-       }
-       getBlockLookupsForTier(CC) {
-         return null === CC ? this.baseBlockLookups : this.tierBlockLookups[CC]
-       }
-       getMinSetting(CC) {
-         return this.minSettings[CC]
-       }
-       getMaxSetting(CC) {
-         return this.maxSettings[CC]
-       }
-       buildTierLookups(CC, DC) {
-         const lC = CC(this.baseSettings),
- ... (35 more removed lines; see GitHub link above)
+       };
+     for (const IF of zF.q)
+       for (const FF of IF.materials)
+         for (const jF of IF.kinds) {
+           var sF, ZF, yF, JF;
+           const pF = null === (sF = IF.inheritsFrom) || void 0 === sF ? void 0 : sF.call(IF, jF),
+             oF = (0, zF.n)(FF, jF);
+           if (lF[oF]) throw new Error(`Item family "${IF.name}" would overwrite the existing item "${oF}"`);
+           const vF = {
+               displayName: null !== (ZF = null === (yF = IF.displayName) || void 0 === yF ? void 0 : yF.call(IF, oF)) && void 0 !== ZF ? ZF : oF
+             },
+             WF = null === (JF = IF.description) || void 0 === JF ? void 0 : JF.call(IF, FF, jF);
+           if (void 0 !== WF && (vF.description = WF), !pF) {
+             if (!IF.metadata) throw new Error(`Item family "${IF.name}" declares neither inheritsFrom nor metadata`);
+             const FF = (0, HF.He)(oF);
+             lF[oF] = {
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40838-L40898` → after: `L8817-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L8817-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L8817-L9333) · [Before (L40838-L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40838-L40898)

```diff
-         if (lC) return !1
-       }
-       return lC
-     }
-     const BC = {
-       [oC.k.DEFAULT]: new wC(aC.c, {}),
-       [oC.k.BOAT]: new wC(AC, KC),
-       [oC.k.GLIDER]: new wC(rC, yC),
-       [oC.k.BALLOON]: new wC(iC, XC),
-       [oC.k.SLEEPING]: new wC({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
- ... (45 more removed lines; see GitHub link above)
+     lF["Cracked Rubellite Pickaxe"] = {
+       ...lF["Rubellite Pickaxe"],
+       displayName: "Cracked Rubellite Pickaxe",
+       description: "Ruby calls it cracked, not beaten. A sturdy pickaxe ready for the stubborn stone in her mine.",
+       multiplier: 4.75,
+       level: 3,
+       damage: 24
+     };
+     for (const [IF, MF] of [
+         ["Goldheart Engine", "goldheartEngine"],
+         ["Deepbite Drill Tip", "deepbiteDrillTip"],
+         ["Empty Fuel Cell", "emptyFuelCell"],
+         ["Blackfire Fuel Cell", "blackfireFuelCell"]
+       ]) lF[IF] = {
+       displayName: {
+         translationKey: `item:${MF}`
+ ... (501 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40906` → after: `L9337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9337) · [Before (L40906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40906)

```diff
-       return BC[CC].getAllSettingsForTier(DC)
+       return [...FF, ...(0, zF.k)(zF.q, jF)].map((FF => XF[FF].id))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40909-L40913` → after: `L9340-L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9340-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9340-L9341) · [Before (L40909-L40913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40909-L40913)

```diff
-     function* UC() {
-       for (const CC in BC) {
-         const DC = Number(CC);
-         yield DC
-       }
+     function DF(FF) {
+       return FF.split(" ")[0]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40915-L40918` → after: `L9343-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9343-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9343-L9350) · [Before (L40915-L40918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40915-L40918)

```diff
- 
-     function TC(CC, DC, lC) {
-       const oC = DC ? CC.fluidSpeedMultiplier : lC ? CC.landSpeedMultiplier : CC.airSpeedMultiplier;
-       return CC.speedMultiplier * oC
+     const hF = .0018;
+     let bF = Object.values(WF.i).reduce(((FF, jF) => Math.max(FF, jF.id)), 0) + 1;
+     for (const IF in lF) lF[IF].id = bF, lF[IF].name = IF, lF[bF] = lF[IF], (0, oF.f)(lF, lF[IF]), ++bF;
+     const OF = {};
+     for (const IF in lF) {
+       var YF;
+       const FF = lF[IF];
+       OF[IF] = null !== (YF = OF[FF.id]) && void 0 !== YF ? YF : new vF.j(FF)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40920-L40922` → after: `L9352-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9352-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9352-L9357) · [Before (L40920-L40922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40920-L40922)

```diff
- 
-     function dC(CC, DC, lC) {
-       return null !== CC.fixedHeading ? CC.fixedHeading : CC.steering ? DC : lC
+     const XF = {},
+       QF = [WF.i, OF].flatMap(Object.entries);
+     for (const [IF, MF] of QF) XF[IF] = MF, XF[MF.id] = MF;
+     for (const IF of CF.c) {
+       const FF = IF;
+       if (!XF[FF]) throw new Error(`Missing "${FF}" item for vehicle type "${IF}"`)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40925` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9370) · [Before (L40925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40925)

```diff
-   39756: (CC, DC, lC) => {
+   39370: (FF, jF, pF) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40927` → after: `L9372-L9379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9372-L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9372-L9379) · [Before (L40927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40927)

```diff
-       d: () => AC
+       c: () => iF,
+       e: () => ZF,
+       h: () => tF,
+       l: () => qF,
+       p: () => gF,
+       q: () => KF,
+       t: () => yF,
+       x: () => lF
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40929-L40960` → after: `L9381-L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9381-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9381-L9394) · [Before (L40929-L40960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40929-L40960)

```diff
-     var oC = lC(10709),
-       aC = lC(382);
-     const PC = {
-         Vines: {
-           upForceScalar: 1.05
-         },
-         "Maple Ladder": {
-           upForceScalar: 1.05
-         },
-         "Pine Ladder": {
-           upForceScalar: 1.05
-         },
-         "Plum Ladder": {
-           upForceScalar: 1.05
-         },
-         "Cedar Ladder": {
- ... (16 more removed lines; see GitHub link above)
+     var HF = pF(362),
+       oF = pF(646),
+       vF = pF(10816),
+       WF = pF(36065);
+ 
+     function tF(FF, jF) {
+       console.assert("meta|charging1" === jF.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|charging1");
+       const pF = {
+         ...jF
+       };
+       return delete pF.rootMetaDesc, {
+         [FF]: {
+           ...jF,
+           textureInfo: jF.textureName
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40962-L40963` → after: `L9396-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9396-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9396-L9398) · [Before (L40962-L40963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40962-L40963)

```diff
-         "Spectral Ladder": {
-           upForceScalar: 1.05
+         [`${FF}|meta|charging2`]: {
+           ...pF,
+           textureInfo: `${jF.textureName}_charging_2`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40965-L40966` → after: `L9400-L9402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9400-L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9400-L9402) · [Before (L40965-L40966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40965-L40966)

```diff
-         "Mango Ladder": {
-           upForceScalar: 1.05
+         [`${FF}|meta|charging3`]: {
+           ...pF,
+           textureInfo: `${jF.textureName}_charging_3`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40968-L40969` → after: `L9404-L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9404-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9404-L9420) · [Before (L40968-L40969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40968-L40969)

```diff
-         "Iron Ladder": {
-           upForceScalar: 1.4
+         [`${FF}|meta|charging4`]: {
+           ...pF,
+           textureInfo: `${jF.textureName}_charging_4`
+         }
+       }
+     }
+ 
+     function KF(FF, jF) {
+       console.assert("meta|dir1" === jF.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|dir1");
+       const pF = {
+         ...jF
+       };
+       return delete pF.rootMetaDesc, {
+         [FF]: {
+           ...jF,
+           heldItemGlb: FF,
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40971-L40972` → after: `L9422-L9425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9422-L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9422-L9425) · [Before (L40971-L40972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40971-L40972)

```diff
-         "Maple Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir2`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_2`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40974-L40975` → after: `L9427-L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9427-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9427-L9430) · [Before (L40974-L40975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40974-L40975)

```diff
-         "Pine Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir3`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_3`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40977-L40978` → after: `L9432-L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9432-L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9432-L9435) · [Before (L40977-L40978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40977-L40978)

```diff
-         "Plum Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir4`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_4`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40980-L40981` → after: `L9437-L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9437-L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9437-L9440) · [Before (L40980-L40981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40980-L40981)

```diff
-         "Cedar Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir5`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_5`
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40983-L40984` → after: `L9442-L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9442-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9442-L9445) · [Before (L40983-L40984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40983-L40984)

```diff
-         "Aspen Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir6`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_6`
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40986-L40987` → after: `L9447-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9447-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9447-L9450) · [Before (L40986-L40987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40986-L40987)

```diff
-         "Jungle Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir7`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_7`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40989-L40990` → after: `L9452-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9452-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9452-L9455) · [Before (L40989-L40990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40989-L40990)

```diff
-         "Palm Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir8`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_8`
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40992-L40993` → after: `L9457-L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9457-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9457-L9460) · [Before (L40992-L40993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40992-L40993)

```diff
-         "Pear Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir9`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_9`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40995-L40996` → after: `L9462-L9465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9462-L9465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9462-L9465) · [Before (L40995-L40996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40995-L40996)

```diff
-         "Cherry Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir10`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_10`
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L40998-L40999` → after: `L9467-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9467-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9467-L9470) · [Before (L40998-L40999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L40998-L40999)

```diff
-         "Spectral Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir11`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_11`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41001-L41002` → after: `L9472-L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9472-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9472-L9475) · [Before (L41001-L41002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41001-L41002)

```diff
-         "Mango Trapdoor": {
-           upForceScalar: .95
+         [`${FF}|meta|dir12`]: {
+           ...pF,
+           displayName: FF,
+           textureInfo: `${jF.textureName}_dir_12`
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41038-L41207` → after: `L9483-L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9483-L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9483-L9487) · [Before (L41038-L41207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41038-L41207)

```diff
-       return !CC.released && (lC || !DC)
-     }
- 
-     function KC(CC, DC, lC, oC, aC) {
-       return CC && DC && (0 !== lC[0] && !oC || 0 !== lC[2] && !aC)
-     }
-   },
-   7666: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => cC,
-       g: () => aC,
-       i: () => hC
-     });
-     var oC = lC(7668);
- 
-     function aC(CC, DC) {
- ... (154 more removed lines; see GitHub link above)
+       const HF = {
+         [FF]: {
+           ...pF,
+           heldItemGlb: `${jF}_${zF}`,
+           textureInfo: `${jF}_${zF}`
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41209-L41253` → after: `L9489-L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9489-L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9489-L9495) · [Before (L41209-L41253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41209-L41253)

```diff
-         return DC(118) + "i" in xC && yC(), void(CC[XC[20]][XC[54]] = XC[2])
-       }
-       SC(CC[XC[20]].heading = CC[XC[32]] > XC[2] ? CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])] : CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])] + Math[XC[47]], CC[XC[20]][XC[54]] = CC[XC[23]] * Math[DC(XC[55])](CC[XC[32]]) * (XC[0] - CC[XC[50]][DC(119) + DC(XC[21]) + DC(121) … [truncated]
-     }, KC = (...CC) => {
-       function DC(...CC) {
-         return CC[XC[12]] = XC[0], typeof vC[CC[XC[2]]] === XC[18] ? vC[CC[XC[2]]] = function(...CC) {
-           for (SC(CC[XC[12]] = XC[0], CC[XC[57]] = '*%7#[!yuRZX3A1EjBHcM(oq?PWxat;"sOT>d95C:iQ0_G~2}gnw|Ye$&z.]bpvklF=/DLI{@6Jm8`KUhVNf,rS^<)4+', CC[-XC[56]] = "" + (CC[XC[2]] || ""), CC[XC[50]] = CC[-XC[56]].length, CC[XC[9]] = [], CC[XC[36]] = XC[2], CC[XC[23]] = XC[2], CC[-XC[ … [truncated]
-             if (CC[XC[32]] = CC[XC[57]].indexOf(CC[-XC[56]][CC[-XC[53]]]), CC[XC[32]] !== -XC[0])
-               if (CC[-XC[58]] < XC[2]) CC[-XC[58]] = CC[XC[32]];
-               else {
-                 SC(CC[-XC[58]] += CC[XC[32]] * XC[35], CC[XC[36]] |= CC[-XC[58]] << CC[XC[23]], CC[XC[23]] += (CC[-XC[58]] & XC[37]) > XC[38] ? XC[39] : XC[40]);
-                 do {
-                   SC(CC[XC[9]].push(CC[XC[36]] & XC[11]), CC[XC[36]] >>= XC[10], CC[XC[23]] -= XC[10])
-                 } while (CC[XC[23]] > XC[25]);
-                 CC[-XC[58]] = -XC[0]
-               } return CC[-XC[58]] > -XC[0] && CC[XC[9]].push((CC[XC[36]] | CC[-XC[58]] << CC[XC[23]]) & XC[11]), EC(CC[XC[9]])
- ... (29 more removed lines; see GitHub link above)
+       };
+       for (const oF of CF) HF[`${FF}|meta|${oF}`] = {
+         ...pF,
+         heldItemGlb: `${jF}_${oF}`,
+         textureInfo: `${jF}_${oF}`
+       };
+       return HF
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41265-L41277` → after: `L9498-L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9498-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9498-L9501) · [Before (L41265-L41277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41265-L41277)

```diff
-     function AC(CC, DC, lC) {
-       const oC = Math.floor(DC.base[0] + aC),
-         AC = Math.floor(DC.max[0] - aC),
-         KC = Math.floor(DC.base[2] + aC),
-         LC = Math.floor(DC.max[2] - aC);
-       let vC = -1 / 0;
-       for (let bC = oC; bC <= AC; bC++)
-         for (let oC = KC; oC <= LC; oC++) {
-           const AC = CC(bC, lC, oC);
-           if (!AC) continue;
-           const KC = Array.isArray(AC) ? AC : PC;
-           for (let CC = 0; CC < KC.length; CC += 6) DC.base[0] < bC + KC[CC + 3] - aC && DC.max[0] > bC + KC[CC] + aC && DC.base[1] < lC + KC[CC + 4] - aC && DC.max[1] > lC + KC[CC + 1] + aC && DC.base[2] < oC + KC[CC + 5] - aC && DC.max[2] > oC + KC[CC + 2] + aC && lC + KC[CC +  … [truncated]
-         }
+     function gF(FF, jF) {
+       const pF = {},
+         HF = (0, vF.J)(FF, jF);
+       for (const oF in HF) Object.assign(pF, tF(oF, HF[oF]));
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41282-L41289` → after: `L9506-L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9506-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9506-L9540) · [Before (L41282-L41289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41282-L41289)

```diff
-       const oC = Math.floor(DC.base[0] + aC),
-         PC = Math.floor(DC.max[0] - aC),
-         AC = Math.floor(DC.base[2] + aC),
-         KC = Math.floor(DC.max[2] - aC);
-       for (let aC = oC; aC <= PC; aC++)
-         for (let DC = AC; DC <= KC; DC++)
-           if (CC(aC, lC, DC)) return !0;
-       return !1
+       console.assert(4 === pF.length, "Must have 4 textures for bowl fill metadatas");
+       const HF = {
+         ...jF
+       };
+       delete HF.rootMetaDesc, delete HF.textureInfo, delete HF.afterEatenItem;
+       const oF = `Partially Full ${FF}`,
+         vF = `Half Full ${FF}`,
+         WF = `Nearly Full ${FF}`,
+         tF = FF;
+       return {
+         [oF]: {
+           ...jF,
+           textureInfo: pF[0],
+           afterEatenItem: "Bowl",
+           rootMetaDesc: `${oF}|meta|charging1`
+         },
+ ... (19 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41292-L41293` → after: `L9543-L9563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9543-L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9543-L9563) · [Before (L41292-L41293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41292-L41293)

```diff
-     function LC(CC) {
-       return CC.JG && CC.MA > 0 && CC.depenetrate && null === CC.WG
+     function lF() {
+       return Object.fromEntries(oF.t.map((FF => {
+         const jF = (0, HF.De)(FF),
+           pF = (0, HF.He)(FF);
+         return [(0, HF.fc)(FF), {
+           displayName: {
+             translationKey: `item:${jF}SpawnOrb`
+           },
+           type: "Item",
+           textureInfo: `${pF}_spawn_orb`,
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: `item:${jF}SpawnOrbDescription`,
+             params: {
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41296-L41297` → after: `L9566-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9566-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9566-L9570) · [Before (L41296-L41297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41296-L41297)

```diff
-       base: [0, 0, 0],
-       max: [0, 0, 0]
+       Sheep: oF.o.Sheep,
+       "Cave Golem": ["corrupted"],
+       "Draugr Zombie": ["flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
+       "Draugr Huntress": ["chainmail"],
+       "Frost Wraith": ["tattered", "frostKing", "accursed"]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41300-L41341` → after: `L9573-L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9573-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9573-L9576) · [Before (L41300-L41341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41300-L41341)

```diff
-     function bC(CC, DC, lC) {
-       const PC = lC.base[1],
-         LC = Math.floor(PC),
-         bC = AC(CC, lC, LC),
-         cC = bC - PC;
-       if (!(cC >= oC)) return 0;
-       if (KC(DC, lC, LC)) return 0;
-       const hC = vC;
-       for (let oC = 0; oC < 3; oC++) hC.base[oC] = lC.base[oC], hC.max[oC] = lC.max[oC];
-       hC.base[1] += cC, hC.max[1] += cC;
-       const kC = Math.floor(hC.max[1] - aC);
-       for (let oC = Math.floor(bC); oC <= kC; oC++)
-         if (KC(DC, hC, oC) || AC(CC, hC, oC) !== -1 / 0) return 0;
-       return cC
-     }
-   },
- ... (26 more removed lines; see GitHub link above)
+     function ZF() {
+       return Object.fromEntries(oF.m.flatMap((FF => {
+         const jF = (0, HF.He)(FF);
+         return oF.o[FF].map((pF => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41343-L41451` → after: `L9578-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9578-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9578-L9591) · [Before (L41343-L41451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41343-L41451)

```diff
-           if (0 === aC.length) {
-             console.warn("Ran out of enchantments to choose from");
-             break
-           }
-           const {
-             enchantments: DC
-           } = PC, lC = aC[Math.floor(CC.next() * aC.length)];
-           DC[lC] = (null !== (vC = DC[lC]) && void 0 !== vC ? vC : 0) + 1, DC[lC] >= KC && aC.splice(aC.indexOf(lC), 1)
-         }
-         return PC
-       }
-     }
-     const aC = {
-         Sword: ["Damage", "Attack Speed", "Critical Damage"],
-         Spear: ["Damage", "Attack Speed", "Critical Damage"],
-         Dagger: ["Damage", "Attack Speed", "Critical Damage"],
- ... (93 more removed lines; see GitHub link above)
+           const vF = "default" !== pF && (null === (oF = sF[FF]) || void 0 === oF ? void 0 : oF.includes(pF)),
+             WF = vF ? {
+               heldItemGlb: (0, HF.Lb)(FF, "default")
+             } : {};
+           return [(0, HF.Lb)(FF, pF), {
+             type: "Item",
+             textureInfo: `caught_${jF}_${vF?"default":pF}`,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1,
+             ...WF
+           }]
+         }))
+       })))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L41455-L41459` → after: `L9595-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR9595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L9595-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/91.js#L9595-L9612) · [Before (L41455-L41459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/91.js#L41455-L41459)

```diff
-       return LC(CC) + 4 * LC(DC)
-     }
- 
-     function LC(CC) {
-       return (Math.round(CC / (Math.PI / 2)) % 4 + 4) % 4
+       var pF;
+       const HF = {
+         type: "Gun",
+         textureInfo: FF,
+         weight: 1,
+         stackable: !1,
+         keepMetaInChest: !0,
+         ...jF,
+         ...WF.c[FF]
+       };
+       return {
+         [FF]: HF,
+         [`${FF}|RequiresAmmo`]: {
+           ...HF,
+           displayName: FF,
+           heldItemGlb: null !== (pF = HF.heldItemGlb) && void 0 !== pF ? pF : FF
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/92.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/92.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/92.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/92.js#L4)

```diff
-   5801: (CC, DC, lC) => {
+   39379: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L7-L18` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/92.js#L7) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/92.js#L7-L18)

```diff
-       e: () => cl,
-       g: () => YD,
-       h: () => Dl,
-       k: () => GD,
-       o: () => ND,
-       s: () => qD,
-       t: () => WD,
-       w: () => sD,
-       z: () => bl,
-       D: () => vl,
-       H: () => mD,
-       L: () => eD
+       g: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L20-L505` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/92.js#L9-L10) · [Before (L20-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/92.js#L20-L505)

```diff
-     var oC = lC(2567);
-     const aC = Function.prototype.toString,
-       PC = RegExp.prototype.exec,
-       AC = Reflect.apply,
-       KC = Function.prototype.call,
-       LC = Function.prototype.apply,
-       vC = Function.prototype.bind,
-       bC = Object.defineProperty,
-       cC = Uint8Array;
-     let hC, kC;
-     try {
-       hC = globalThis.crypto, kC = void 0 === hC || null === hC ? void 0 : hC.getRandomValues
-     } catch {}
-     const QC = "bloxdBindApply";
-     let rC;
-     try {
- ... (470 more removed lines; see GitHub link above)
+     const HF = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       oF = 50 == pF.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/93.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/93.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L4-L12009` → after: `L4-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L4-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L4-L139) · [Before (L4-L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L4-L12009)

```diff
-   35690: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       EverythingMenu: () => Uc
-     });
-     var oC = lC(81),
-       aC = lC(1214),
-       PC = lC.n(aC),
-       AC = lC(1312),
-       KC = lC(1581),
-       LC = lC(2384),
-       vC = lC(1700),
-       bC = lC(1223),
-       cC = lC(1431);
- 
-     function hC(CC) {
-       return !!CC.iconElement || !!CC.faIcon
- ... (11990 more removed lines; see GitHub link above)
+   39384: (FF, jF, pF) => {
+     if (pF.d(jF, {
+         c: () => KF,
+         f: () => oF,
+         j: () => WF,
+         m: () => vF,
+         p: () => hF,
+         q: () => yF
+       }), 50 == pF.j) var HF = pF(39390);
+     const oF = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       vF = ["Blade", "Guard", "Handle"],
+       WF = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (120 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12011-L12146` → after: `L141-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L141-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L141-L183) · [Before (L12011-L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12011-L12146)

```diff
-       aC = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
-         circle: !1,
- ... (120 more removed lines; see GitHub link above)
+       CF = 1.15,
+       qF = 1.35,
+       gF = .06,
+       iF = {
+         defence: {
+           name: "Bulwark",
+           amount: .06,
+           describe: FF => `${YF(.06*FF)} less damage taken`
+         },
+         coins: {
+           name: "Midas",
+           amount: 4,
+           describe: FF => `Mobs you slay drop ${Math.round(4*FF)}+ extra coins`
+         },
+         crit: {
+           name: "Keen Edge",
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12206-L12257` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L187-L190) · [Before (L12206-L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12206-L12257)

```diff
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
-         },
- ... (36 more removed lines; see GitHub link above)
+         eclipseField: {
+           name: "Eclipse Field",
+           description: "Right-click: slow every mob within 6 blocks for 3s",
+           cooldownMs: 25e3
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12259-L12261` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L192-L195) · [Before (L12259-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12259-L12261)

```diff
-         saveBusy: {
-           text: "Wait for the last save to finish, then try again.",
-           type: "Error"
+         starfall: {
+           name: "Meteor Shower",
+           description: "Right-click: call five falling stars around you",
+           cooldownMs: 3e4
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12263-L12265` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L197-L200) · [Before (L12263-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12263-L12265)

```diff
-         saveClosed: {
-           text: "The replay closed or changed before it was saved, so save it again.",
-           type: "Error"
+         magmaWave: {
+           name: "Magma Wave",
+           description: "Right-click: lay a line of fire pools ahead of you",
+           cooldownMs: 2e4
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12267-L12269` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L202-L205) · [Before (L12267-L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12267-L12269)

```diff
-         cantOpen: {
-           text: "This replay can't be opened, so try a different file.",
-           type: "Error"
+         bloodPact: {
+           name: "Blood Pact",
+           description: "Right-click: heal 30% of your health",
+           cooldownMs: 4e4
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12271-L12273` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L207-L210) · [Before (L12271-L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12271-L12273)

```diff
-         replayTooOld: {
-           text: "This replay was made with an older version of Bloxd and can't be opened.",
-           type: "Error"
+         moonDash: {
+           name: "Moon Dash",
+           description: "Right-click: dash forward, striking mobs you pass",
+           cooldownMs: 12e3
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12275-L12277` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L212-L215) · [Before (L12275-L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12275-L12277)

```diff
-         replayNotKept: {
-           text: "Bloxd updated as your replay opened, so open it again.",
-           type: "Error"
+         warcry: {
+           name: "Warcry",
+           description: "Right-click: deal 30% more damage for 8s",
+           cooldownMs: 35e3
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12279-L12282` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L217-L220) · [Before (L12279-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12279-L12282)

```diff
-         matchDownloading: {
-           text: "Loading the match's replay",
-           type: "Success",
-           timeoutMs: 12e4
+         quake: {
+           name: "Quake",
+           description: "Right-click: slam the ground, hurling mobs within 5 blocks",
+           cooldownMs: 18e3
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12284-L12306` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L222-L225) · [Before (L12284-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12284-L12306)

```diff
-         matchNotKept: {
-           text: "This match's replay is no longer kept.",
-           type: "Error"
-         },
-         matchDownloadFailed: {
-           text: "The match's replay didn't load, so try again shortly.",
-           type: "Error"
-         },
-         cropFailed: {
-           text: "The crop didn't work, so try again.",
-           type: "Error"
-         },
-         cropBusy: {
-           text: "Wait for the crop to finish, then try again.",
-           type: "Error"
-         },
- ... (7 more removed lines; see GitHub link above)
+         gildedEdge: {
+           name: "Gilded Edge",
+           description: "Right-click: your next 5 hits deal 50% more damage",
+           cooldownMs: 25e3
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12309-L12622` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L228-L229) · [Before (L12309-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12309-L12622)

```diff
-       KC = new Set(Object.values(AC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));
- 
-     function LC(CC) {
-       return CC instanceof Error && KC.has(CC.message) ? CC.message : void 0
-     }
- 
-     function vC(CC) {
-       oC.h.zb("hideBottomMessage", CC.text)
-     }
- 
-     function bC(CC) {
-       var DC;
-       const lC = null !== (DC = CC.timeoutMs) && void 0 !== DC ? DC : "Error" === CC.type ? aC : PC;
-       oC.h.zb("showBottomMessage", {
-         message: CC.text,
-         timeoutLength: lC,
- ... (298 more removed lines; see GitHub link above)
+       sF = 50 == pF.j ? HF.d : null,
+       ZF = "skyblock:forged:";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12625-L12639` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L232) · [Before (L12625-L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12625-L12639)

```diff
-       return CC ? () => !0 : DC()
-     }
-     async function cC(CC) {
-       try {
-         const DC = bC(CC, vC),
-           lC = navigator.gpu;
-         if (void 0 === DC || void 0 === lC) return !1;
-         const oC = await (0, AC.m)(lC, {
-           seed: !1,
-           compatibility: DC
-         });
-         return "string" !== typeof oC && oC.compatibility && !(0, AC.h)(oC.adapter)
-       } catch (DC) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", DC), !1
-       }
+       return `${FF} ${jF}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12641-L12827` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L234) · [Before (L12641-L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12641-L12827)

```diff
-   },
-   35868: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => aC,
-       f: () => AC
-     });
-     const oC = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (171 more removed lines; see GitHub link above)
+     oF.flatMap((FF => vF.map((jF => yF(FF, jF)))));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12869` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L238-L240) · [Before (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12869)

```diff
-         threshold: DC
+         blade: jF,
+         guard: pF,
+         handle: HF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12871-L12887` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L242) · [Before (L12871-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12871-L12887)

```diff
-       return Number.isFinite(DC)
-     }));
- 
-     function AC(CC) {
-       const DC = Math.abs(CC),
-         lC = CC < 0 ? "-" : "";
-       for (const {
-           threshold: oC,
-           suffix: aC
-         }
-         of PC)
-         if (DC >= oC) {
-           const CC = DC / oC;
-           if (CC >= 1e3) return `${lC}${DC.toExponential(2).replace("e+","e")}`;
-           let PC;
-           return PC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${lC}${PC}${aC}`
- ... (1 more removed lines; see GitHub link above)
+       return `${ZF}${jF.toLowerCase()}-${pF.toLowerCase()}-${HF.toLowerCase()}`
```
