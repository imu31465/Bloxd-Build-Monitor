# Changed — Bundle Modifications Report (Part 019 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `19 / 80` (**264** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 12. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L62-L63` → after: `L128-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L128-L142) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L62-L63)

```diff
-       zp = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56114: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "instancesDeclaration",
+       UD = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L69` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L148) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L69)

```diff
-   55436: (pp, op, gp) => {
+   56145: (DD, JD, FD) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L73` → after: `L152-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L152-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L152-L165) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L73)

```diff
-     var Zp = gp(42170);
+     var kD = FD(43135);
+     const sD = "instancesVertex",
+       UD = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56139: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(43135);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L75-L76` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L167-L168) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L75-L76)

```diff
-       zp = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+       UD = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L82` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L174) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L82)

```diff
-   55509: (pp, op, gp) => {
+   56189: (DD, JD, FD) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L86-L89` → after: `L178-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L178-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L178-L207) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L86-L89)

```diff
-     var Zp = gp(42170);
-     const Tp = "logDepthFragment",
-       zp = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "logDepthVertex",
+       UD = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56121: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "mainUVVaryingDeclaration",
+       UD = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L95` → after: `L213-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L213-L239) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L95)

```diff
-   67821: (pp, op, gp) => {
+   56083: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "sceneUboDeclaration",
+       UD = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56184: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L97-L109` → after: `L241-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L241-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L241-L358) · [Before (L97-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L97-L109)

```diff
-       skyPixelShaderWGSL: () => Up
-     });
-     var Zp = gp(42170),
-       Tp = gp(55503),
-       zp = gp(55436),
-       Op = gp(55505),
-       Dp = gp(55401),
-       ap = gp(55507),
-       Bp = gp(55509),
-       Ip = gp(55512);
-     const lp = "imageProcessingCompatibility",
-       bp = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[lp] || (Zp.d.IncludesShadersStoreWGSL[lp] = bp);
+       defaultVertexShader: () => ZJ
+     });
+     var kD = FD(43135);
+     const sD = "decalVertexDeclaration",
+       UD = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+         name: sD,
+         shader: UD
+       },
+       dD = "defaultVertexDeclaration",
+       uD = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     kD.b.IncludesShadersStore[dD] || (kD.b.IncludesShadersStore[dD] = uD);
+     const pD = {
+       name: dD,
+       shader: uD
+ ... (102 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L114-L118` → after: `L363-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L363-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L363-L392) · [Before (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L114-L118)

```diff
-       qp = "skyPixelShader",
-       Cp = "varying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;unif … [truncated]
-     Zp.d.ShadersStoreWGSL[qp] || (Zp.d.ShadersStoreWGSL[qp] = Cp);
-     const ip = [Tp.b, zp.d, Op.c, Dp.d, ap.b, Bp.d, Ip.b, jp];
-     for (const rp of ip) Zp.d.IncludesShadersStoreWGSL[rp.name] || (Zp.d.IncludesShadersStoreWGSL[rp.name] = rp.shader);
+       jJ = "bumpVertex",
+       tJ = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     kD.b.IncludesShadersStore[jJ] || (kD.b.IncludesShadersStore[jJ] = tJ);
+     const eJ = {
+       name: jJ,
+       shader: tJ
+     };
+     var yJ = FD(56170),
+       hJ = FD(56175);
+     const rJ = "shadowsVertex",
+       GJ = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     kD.b.IncludesShadersStore[rJ] || (kD.b.IncludesShadersStore[rJ] = GJ);
+     const BJ = {
+       name: rJ,
+       shader: GJ
+     };
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L4)

```diff
-   55401: (pp, op, gp) => {
+   56095: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L6)

```diff
-       d: () => Op
+       c: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "helperFunctions",
-       zp = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     FD(56083), FD(56091);
+     const sD = "defaultUboDeclaration",
+       UD = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L17` → after: `L18-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L18-L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L17)

```diff
-   66066: (pp, op, gp) => {
+   56121: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "mainUVVaryingDeclaration",
+       UD = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56091: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => ap
+       defaultPixelShader: () => KJ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L21-L27` → after: `L61-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L61-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/383.js#L61-L228) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/383.js#L21-L27)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55401);
-     const zp = "rgbdDecodePixelShader",
-       Op = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     Zp.d.ShadersStoreWGSL[zp] || (Zp.d.ShadersStoreWGSL[zp] = Op);
-     const Dp = [Tp.d];
-     for (const Bp of Dp) Zp.d.IncludesShadersStoreWGSL[Bp.name] || (Zp.d.IncludesShadersStoreWGSL[Bp.name] = Bp.shader);
+     var kD = FD(43135);
+     const sD = "decalFragmentDeclaration",
+       UD = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+         name: sD,
+         shader: UD
+       },
+       dD = "defaultFragmentDeclaration",
+       uD = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     kD.b.IncludesShadersStore[dD] || (kD.b.IncludesShadersStore[dD] = uD);
+     const pD = {
+       name: dD,
+       shader: uD
+     };
+     var zD = FD(56083),
+ ... (152 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/384.js#L4)

```diff
-   55401: (pp, op, gp) => {
+   56234: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/384.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/384.js#L6)

```diff
-       d: () => Op
+       b: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "helperFunctions",
-       zp = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/384.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/384.js#L17-L19)

```diff
-   66091: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       rgbdEncodePixelShaderWGSL: () => ap
+   56222: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L21-L27` → after: `L21-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L21-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/384.js#L21-L142) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/384.js#L21-L27)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55401);
-     const zp = "rgbdEncodePixelShader",
-       Op = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     Zp.d.ShadersStoreWGSL[zp] || (Zp.d.ShadersStoreWGSL[zp] = Op);
-     const Dp = [Tp.d];
-     for (const Bp of Dp) Zp.d.IncludesShadersStoreWGSL[Bp.name] || (Zp.d.IncludesShadersStoreWGSL[Bp.name] = Bp.shader);
+     var kD = FD(43135);
+     const sD = "clipPlaneFragmentDeclaration",
+       UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56249: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "fogFragment",
+       UD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+ ... (106 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L4)

```diff
-   55449: (pp, op, gp) => {
+   56234: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L6)

```diff
-       c: () => Op
+       b: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimation",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L17)

```diff
-   55414: (pp, op, gp) => {
+   56222: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L19)

```diff
-       d: () => Op
+       b: () => xD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L21-L24)

```diff
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimationDeclaration",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "clipPlaneFragmentDeclaration",
+       UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L30)

```diff
-   55405: (pp, op, gp) => {
+   56249: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L32)

```diff
-       b: () => Op
+       d: () => xD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L34-L37)

```diff
-     var Zp = gp(42170);
-     const Tp = "bonesDeclaration",
-       zp = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "fogFragment",
+       UD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L43)

```diff
-   55443: (pp, op, gp) => {
+   56226: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L45)

```diff
-       d: () => Op
+       e: () => xD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L47-L50)

```diff
-     var Zp = gp(42170);
-     const Tp = "bonesVertex",
-       zp = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "fogFragmentDeclaration",
+       UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L56)

```diff
-   55451: (pp, op, gp) => {
+   56101: (DD, JD, FD) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L58)

```diff
-       e: () => Op
+       d: () => xD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L60-L63)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "helperFunctions",
+       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L69)

```diff
-   55426: (pp, op, gp) => {
+   56139: (DD, JD, FD) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L71)

```diff
-       e: () => Op
+       c: () => xD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L73-L76)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "logDepthDeclaration",
+       UD = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L82)

```diff
-   55456: (pp, op, gp) => {
+   56242: (DD, JD, FD) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L84)

```diff
-       b: () => Op
+       e: () => xD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L86-L89)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogVertex",
-       zp = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "logDepthFragment",
+       UD = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L95-L97)

```diff
-   55434: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
+   68840: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       skyPixelShader: () => GD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L99-L102` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L99-L109) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L99-L102)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogVertexDeclaration",
-       zp = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56222),
+       UD = FD(56139),
+       xD = FD(56226),
+       dD = FD(56101),
+       uD = FD(56234),
+       pD = FD(56242),
+       zD = FD(56249);
+     const jD = "imageProcessingCompatibility",
+       tD = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     kD.b.IncludesShadersStore[jD] || (kD.b.IncludesShadersStore[jD] = tD);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L104-L167` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/385.js#L111-L118) · [Before (L104-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/385.js#L104-L167)

```diff
-       name: Tp,
-       shader: zp
-     }
-   },
-   55416: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "instancesDeclaration",
-       zp = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
- ... (48 more removed lines; see GitHub link above)
+         name: jD,
+         shader: tD
+       },
+       yD = "skyPixelShader",
+       hD = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     kD.b.ShadersStore[yD] || (kD.b.ShadersStore[yD] = hD);
+     const rD = [sD.b, UD.c, xD.e, dD.d, uD.b, pD.e, zD.d, eD];
+     for (const BD of rD) kD.b.IncludesShadersStore[BD.name] || (kD.b.IncludesShadersStore[BD.name] = BD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/386.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/386.js#L4)

```diff
-   55451: (pp, op, gp) => {
+   56101: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/386.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/386.js#L6)

```diff
-       e: () => Op
+       d: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "helperFunctions",
+       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/386.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/386.js#L17-L19)

```diff
-   55426: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
+   67059: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       rgbdDecodePixelShader: () => uD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L21-L97` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/386.js#L21-L27) · [Before (L21-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/386.js#L21-L97)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55456: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertex",
-       zp = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
- ... (61 more removed lines; see GitHub link above)
+     var kD = FD(43135),
+       sD = FD(56101);
+     const UD = "rgbdDecodePixelShader",
+       xD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     kD.b.ShadersStore[UD] || (kD.b.ShadersStore[UD] = xD);
+     const dD = [sD.d];
+     for (const pD of dD) kD.b.IncludesShadersStore[pD.name] || (kD.b.IncludesShadersStore[pD.name] = pD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/387.js#L4)

```diff
-   55451: (pp, op, gp) => {
+   56101: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/387.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/387.js#L6)

```diff
-       e: () => Op
+       d: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "helperFunctions",
+       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/387.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/387.js#L17-L19)

```diff
-   55426: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
+   67074: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       rgbdEncodePixelShader: () => uD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L21-L97` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L27) · [Before (L21-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L97)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55456: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertex",
-       zp = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
- ... (61 more removed lines; see GitHub link above)
+     var kD = FD(43135),
+       sD = FD(56101);
+     const UD = "rgbdEncodePixelShader",
+       xD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     kD.b.ShadersStore[UD] || (kD.b.ShadersStore[UD] = xD);
+     const dD = [sD.d];
+     for (const pD of dD) kD.b.IncludesShadersStore[pD.name] || (kD.b.IncludesShadersStore[pD.name] = pD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   55507: (pp, op, gp) => {
+   56161: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L6)

```diff
-       b: () => Op
+       c: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimation",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L17)

```diff
-   55503: (pp, op, gp) => {
+   56112: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L19)

```diff
-       b: () => Op
+       e: () => xD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L24)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragmentDeclaration",
-       zp = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimationDeclaration",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L30)

```diff
-   55512: (pp, op, gp) => {
+   56104: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L32)

```diff
-       b: () => Op
+       e: () => xD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L34-L37)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogFragment",
-       zp = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bonesDeclaration",
+       UD = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L43)

```diff
-   55505: (pp, op, gp) => {
+   56153: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L45)

```diff
-       c: () => Op
+       b: () => xD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L47-L50)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogFragmentDeclaration",
-       zp = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bonesVertex",
+       UD = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L56)

```diff
-   55535: (pp, op, gp) => {
+   56170: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56126: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+ ... (76 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L58)

```diff
-       colorPixelShaderWGSL: () => lp
+       colorVertexShader: () => BD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L60-L69` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/388.js#L151-L167) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/388.js#L60-L69)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55503),
-       zp = gp(55505),
-       Op = gp(55507),
-       Dp = gp(55512);
-     const ap = "colorPixelShader",
-       Bp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     Zp.d.ShadersStoreWGSL[ap] || (Zp.d.ShadersStoreWGSL[ap] = Bp);
-     const Ip = [Tp.b, zp.c, Op.b, Dp.b];
-     for (const bp of Ip) Zp.d.IncludesShadersStoreWGSL[bp.name] || (Zp.d.IncludesShadersStoreWGSL[bp.name] = bp.shader);
+     var kD = FD(43135),
+       sD = FD(56104),
+       UD = FD(56112),
+       xD = FD(56126),
+       dD = FD(56131),
+       uD = FD(56114),
+       pD = FD(56145),
+       zD = FD(56153),
+       jD = FD(56161),
+       tD = FD(56170),
+       eD = FD(56175),
+       yD = FD(56184);
+     const hD = "colorVertexShader",
+       rD = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     kD.b.ShadersStore[hD] || (kD.b.ShadersStore[hD] = rD);
+     const GD = [sD.e, UD.e, xD.b, dD.e, uD.b, pD.d, zD.b, jD.c, tD.e, eD.c, yD.d];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L6)

```diff
-   55523: (pp, op, gp) => {
-     function Zp(pp) {
-       return Math.floor(pp / 8)
+   56170: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/389.js#L16-L27) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L10)

```diff
- 
-     function Tp(pp) {
-       return 1 << pp % 8
+   },
+   56126: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertexDeclaration",
+       UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/389.js#L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/389.js#L13)

```diff
-       OptimizeIndices: () => Op
+       c: () => xD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/389.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/389.js#L15-L30)

```diff
-     class zp {
-       constructor(pp) {
-         this.size = pp, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(pp) {
-         if (pp >= this.size) throw new RangeError("Bit index out of range");
-         const op = Zp(pp),
-           gp = Tp(pp);
-         return 0 !== (this._byteArray[op] & gp)
-       }
-       set(pp, op) {
-         if (pp >= this.size) throw new RangeError("Bit index out of range");
-         const gp = Zp(pp),
-           zp = Tp(pp);
-         op ? this._byteArray[gp] |= zp : this._byteArray[gp] &= ~zp
-       }
+     var kD = FD(43135);
+     const sD = "fogVertex",
+       UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L32-L63` → after: `L42-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L42-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/389.js#L42-L100) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/389.js#L32-L63)

```diff
- 
-     function Op(pp) {
-       const op = [],
-         gp = pp.length / 3;
-       for (let zp = 0; zp < gp; zp++) op.push([pp[3 * zp], pp[3 * zp + 1], pp[3 * zp + 2]]);
-       const Zp = new Map;
-       for (let zp = 0; zp < op.length; zp++) {
-         const pp = op[zp];
-         for (const op of pp) {
-           let pp = Zp.get(op);
-           pp || Zp.set(op, pp = []), pp.push(zp)
-         }
-       }
-       const Tp = new zp(gp),
-         Op = [],
-         Dp = pp => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   56131: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "fogVertexDeclaration",
+       UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56139: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L4)

```diff
-   65243: (pp, op, gp) => {
+   56170: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L6-L150` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L6) · [Before (L6-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L6-L150)

```diff
-       d: () => zp
-     });
-     var Zp = gp(42451),
-       Tp = gp(65251);
-     class zp {
-       constructor(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = gp, this.ugp = [], this._maxBlockCapacity = op || 64, this._selectionContent = new Zp.d(1024), this._creationFunc = pp
-       }
-       update(pp, op, gp) {
-         Tp.d._CreateBlocks(pp, op, gp, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       Vgp(pp) {
-         for (let op = 0; op < this.blocks.length; op++) {
-           this.blocks[op].addEntry(pp)
-         }
- ... (129 more removed lines; see GitHub link above)
+       e: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L152-L198` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L14) · [Before (L152-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L152-L198)

```diff
-     var Zp = gp(42432),
-       Tp = gp(42311),
-       zp = gp(42789),
-       Op = gp(65200),
-       Dp = gp(42514),
-       ap = gp(42145),
-       Bp = gp(65243);
-     class Ip {
-       constructor(pp) {
-         this.name = Dp.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Op.x(Tp.r.Zero(), new Tp.r(1, 1, 1)), (pp = pp || ap.c.LastCreatedScene) && (this.ip = pp, this.ip.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.ip.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.ip.onMeshRemovedObservable.add((pp => {
-           const op = this.ip.selectionOctree;
-           if (void 0 !== op && null !== op) {
-             const gp = op.ugp.indexOf(pp); - 1 !== gp && op.ugp.splice(gp, 1)
- ... (31 more removed lines; see GitHub link above)
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L224` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L17) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L224)

```diff
-   65200: (pp, op, gp) => {
+   56126: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L226-L235` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L19) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L226-L235)

```diff
-       c: () => Lp,
-       e: () => Cp,
-       g: () => qp,
-       h: () => jp,
-       l: () => sp,
-       n: () => yp,
-       p: () => Rp,
-       r: () => Ap,
-       u: () => Fp,
-       x: () => lp
+       b: () => xD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L237-L243` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L24) · [Before (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L237-L243)

```diff
-     var Zp = gp(42319),
-       Tp = gp(42311),
-       zp = gp(42328),
-       Op = gp(42663),
-       Dp = gp(42479),
-       ap = gp(42145),
-       Bp = gp(42533);
+     var kD = FD(43135);
+     const sD = "clipPlaneVertexDeclaration",
+       UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L245-L616` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L26-L27) · [Before (L245-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L245-L616)

```diff
-       internalPickerForMesh: void 0
-     };
-     class lp {
-       constructor(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zp.d;
-         this.origin = pp, this.direction = op, this.length = gp, this.epsilon = Tp
-       }
-       clone() {
-         return new lp(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const Zp = lp._TmpVector3[0].lgp(pp.x - gp, pp.y - gp, pp.z - gp),
-           Tp = lp._TmpVector3[1].lgp(op.x + gp, op.y + gp, op.z + gp);
-         let zp, Op, Dp, ap, Bp = 0,
- ... (356 more removed lines; see GitHub link above)
+       name: sD,
+       shader: UD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1062` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L30) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1062)

```diff
-   65231: (pp, op, gp) => {
+   56175: (DD, JD, FD) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1066-L1122` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L34-L40) · [Before (L1066-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1066-L1122)

```diff
-     var Zp = gp(44493);
-     class Tp extends Zp.d {
-       constructor(pp, op, gp, Tp, zp) {
-         let Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Dp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           ap = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           Bp = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           Ip = arguments.length > 9 ? arguments[9] : void 0,
-           lp = arguments.length > 10 ? arguments[10] : void 0,
-           bp = arguments.length > 11 ? arguments[11] : void 0,
-           jp = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, zp, !Op, Dp, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Ip), this.format = Tp, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Bp || (ap = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Bp || (ap = … [truncated]
-       }
-       update(pp) {
-         this.updateMipLevel(pp, 0)
-       }
- ... (41 more removed lines; see GitHub link above)
+     var kD = FD(43135);
+     const sD = "fogVertex",
+       UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1125` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L43) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1125)

```diff
-   65257: (pp, op, gp) => {
+   56131: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1127-L1144` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L45) · [Before (L1127-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1127-L1144)

```diff
-       d: () => Zp.d
-     });
-     var Zp = gp(42789);
-     (0, Zp.g)()
-   },
-   65213: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Zp.e
-     });
-     var Zp = gp(42798);
-     (0, Zp.h)()
-   },
-   65225: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Tp,
-       d: () => zp,
- ... (2 more removed lines; see GitHub link above)
+       e: () => xD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1146-L1180` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L47-L53) · [Before (L1146-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1146-L1180)

```diff
-     var Zp = gp(42390);
-     class Tp {
-       constructor(pp, op, gp) {
-         this.gradient = pp, this.color1 = op, this.color2 = gp
-       }
-       getColorToRef(pp) {
-         this.color2 ? Zp.c.LerpToRef(this.color1, this.color2, Math.random(), pp) : pp.Ix(this.color1)
-       }
-     }
-     class zp {
-       constructor(pp, op) {
-         this.gradient = pp, this.color = op
-       }
-     }
-     class Op {
-       constructor(pp, op, gp) {
- ... (19 more removed lines; see GitHub link above)
+     var kD = FD(43135);
+     const sD = "fogVertexDeclaration",
+       UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1183` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L56) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1183)

```diff
-   65235: (pp, op, gp) => {
+   56139: (DD, JD, FD) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1185` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L58) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1185)

```diff
-       b: () => Op
+       c: () => xD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1187-L1230` → after: `L60-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L60-L66) · [Before (L1187-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1187-L1230)

```diff
-     var Zp = gp(42311),
-       Tp = gp(42337),
-       zp = gp(42438);
-     class Op {
-       constructor() {
-         this.direction1 = new Zp.r(0, 1, 0), this.direction2 = new Zp.r(0, 1, 0), this.minEmitBox = new Zp.r(-.5, -.5, -.5), this.maxEmitBox = new Zp.r(.5, .5, .5)
-       }
-       startDirectionFunction(pp, op, gp, zp) {
-         const Op = (0, Tp.p)(this.direction1.x, this.direction2.x),
-           Dp = (0, Tp.p)(this.direction1.y, this.direction2.y),
-           ap = (0, Tp.p)(this.direction1.z, this.direction2.z);
-         if (zp) return op.x = Op, op.y = Dp, void(op.z = ap);
-         Zp.r.TransformNormalFromFloatsToRef(Op, Dp, ap, pp, op)
-       }
-       startPositionFunction(pp, op, gp, zp) {
-         const Op = (0, Tp.p)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     var kD = FD(43135);
+     const sD = "logDepthDeclaration",
+       UD = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1233` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L69) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1233)

```diff
-   65219: (pp, op, gp) => {
+   56189: (DD, JD, FD) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1235` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L71) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1235)

```diff
-       e: () => eo
+       d: () => xD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L1237-L4447` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L73-L79) · [Before (L1237-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L1237-L4447)

```diff
-     var Zp = gp(65225),
-       Tp = gp(42143),
-       zp = gp(42311),
-       Op = gp(42482),
-       Dp = gp(65231),
-       ap = gp(42145),
-       Bp = gp(42640),
-       Ip = gp(42390),
-       lp = gp(65235),
-       bp = gp(42438),
-       jp = gp(42337);
-     class qp {
-       constructor() {
-         this.direction1 = new zp.r(0, 1, 0), this.direction2 = new zp.r(0, 1, 0)
-       }
-       startDirectionFunction(pp, op, gp, Zp) {
- ... (3195 more removed lines; see GitHub link above)
+     var kD = FD(43135);
+     const sD = "logDepthVertex",
+       UD = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4453` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L82) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L4453)

```diff
-   65267: (pp, op, gp) => {
+   68833: (DD, JD, FD) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4455-L4456` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L84) · [Before (L4455-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L4455-L4456)

```diff
-       SkyMaterial: () => dp,
-       _MaxColorValueForRenderTarget: () => rp
+       skyVertexShader: () => eD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4458-L4486` → after: `L86-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/390.js#L86-L100) · [Before (L4458-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/390.js#L4458-L4486)

```diff
-     var Zp = gp(42356),
-       Tp = gp(42358),
-       zp = gp(42378),
-       Op = gp(42747),
-       Dp = gp(42642),
-       ap = gp(42711),
-       Bp = gp(65239),
-       Ip = gp(44516),
-       lp = gp(42425),
-       bp = gp(42347),
-       jp = gp(42725),
-       qp = gp(42714),
-       Cp = gp(42701),
-       ip = gp(42697);
-     class Up extends Dp.b {
-       constructor() {
- ... (13 more removed lines; see GitHub link above)
+     var kD = FD(43135),
+       sD = FD(56139),
+       UD = FD(56126),
+       xD = FD(56131),
+       dD = FD(56170),
+       uD = FD(56189),
+       pD = FD(56175);
+     const zD = "skyVertexShader",
+       jD = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     kD.b.ShadersStore[zD] || (kD.b.ShadersStore[zD] = jD);
+     const tD = [sD.c, UD.b, xD.e, dD.e, uD.d, pD.c];
+     for (const yD of tD) kD.b.IncludesShadersStore[yD.name] || (kD.b.IncludesShadersStore[yD.name] = yD.shader);
+     const eD = {
+       name: zD,
+       shader: jD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/391.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   65259: (pp, op, gp) => {
+   56234: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56222: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/391.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/391.js#L6)

```diff
-       installImageBitmapTextureLoader: () => Bp
+       colorPixelShader: () => jD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L64` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L72) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L64)

```diff
-     var Zp = gp(42187),
-       Tp = gp(42398);
-     (0, Tp.q)();
-     var zp = gp(5979);
- 
-     function Op(pp, op) {
-       if ("string" === typeof pp) {
-         const gp = (0, zp.f)(pp);
-         return gp ? new Blob([(0, zp.b)(gp.base64)], {
-           type: gp.mimeType || op
-         }) : null
-       }
-       return pp instanceof Blob ? pp : new Blob([pp], {
-         type: op
-       })
-     }
- ... (41 more removed lines; see GitHub link above)
+     var kD = FD(43135),
+       sD = FD(56222),
+       UD = FD(56226),
+       xD = FD(56234),
+       dD = FD(56249);
+     const uD = "colorPixelShader",
+       pD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     kD.b.ShadersStore[uD] || (kD.b.ShadersStore[uD] = pD);
+     const zD = [sD.b, UD.e, xD.b, dD.d];
+     for (const tD of zD) kD.b.IncludesShadersStore[tD.name] || (kD.b.IncludesShadersStore[tD.name] = tD.shader);
+     const jD = {
+       name: uD,
+       shader: pD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   66038: (pp, op, gp) => {
+   56331: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimation",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56291: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => Ap
+       defaultVertexShaderWGSL: () => IJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L69` → after: `L243-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L243-L252) · [Before (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L69)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(1521),
-       Dp = gp(1954),
-       ap = gp(2784),
-       Bp = gp(1655),
-       Ip = gp(1432),
-       lp = gp(1875),
-       bp = gp(54890),
-       jp = gp(54884),
-       qp = gp(2011),
-       Cp = gp(1446),
-       ip = gp(4544);
-     const Up = new class {
-       constructor() {
- ... (46 more removed lines; see GitHub link above)
+     var kD = FD(43135),
+       sD = FD(56261),
+       UD = FD(56268),
+       xD = FD(56277);
+     const dD = "uvAttributeDeclaration",
+       uD = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     kD.b.IncludesShadersStoreWGSL[dD] || (kD.b.IncludesShadersStoreWGSL[dD] = uD);
+     const pD = {
+       name: dD,
+       shader: uD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L71-L78` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L254-L263) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L71-L78)

```diff
-     var rp = gp(54930),
-       dp = gp(2279),
-       Vp = gp(4208),
-       vp = gp(1620);
-     const Sp = {
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
+     var zD = FD(56280),
+       jD = FD(56289),
+       tD = FD(56291),
+       eD = FD(56295);
+     const yD = "prePassVertexDeclaration",
+       hD = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELO … [truncated]
+     kD.b.IncludesShadersStoreWGSL[yD] || (kD.b.IncludesShadersStoreWGSL[yD] = hD);
+     const rD = {
+       name: yD,
+       shader: hD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L80-L330` → after: `L265-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L265-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L265-L388) · [Before (L80-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L80-L330)

```diff
- 
-     function Rp(pp) {
-       let {
-         title: op,
-         typedGems: gp,
-         usagePointsPerGem: Tp,
-         topUp: ap,
-         extraButtons: Bp,
-         onToppedUp: Ip,
-         onNotEnoughGems: lp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Op.D)(), qp = (0, ip.usePremiumCurrencyBalance)(), Cp = (0, Zp.useRef)(null), [Up, rp] = (0, Zp.useState)(null === gp ? null : String(gp)), Rp = null !== Up && void 0 !== Up ? Up : String(function(pp) {
-         return Math.max(jp.k, Math.min(100, null !== pp && void 0 !== pp ? pp : 100))
-       }(qp));
- ... (235 more removed lines; see GitHub link above)
+     var GD = FD(56297);
+     const BD = "samplerVertexDeclaration",
+       LD = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying v_VARYINGNAME_UV: vec2f;\n#endif\n";
+     kD.b.IncludesShadersStoreWGSL[BD] || (kD.b.IncludesShadersStoreWGSL[BD] = LD);
+     const SD = {
+         name: BD,
+         shader: LD
+       },
+       fD = "bumpVertexDeclaration",
+       nD = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     kD.b.IncludesShadersStoreWGSL[fD] || (kD.b.IncludesShadersStoreWGSL[fD] = nD);
+     const qD = {
+       name: fD,
+       shader: nD
+     };
+     var ID = FD(56304),
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L332-L333` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/392.js#L390) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/392.js#L332-L333)

```diff
-   },
-   66045: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/393.js#L4-L214) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/393.js#L4)

```diff
-   66054: (pp, op, gp) => {
+   56403: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56389: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+ ... (195 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L6-L67` → after: `L216-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L216-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/393.js#L216-L377) · [Before (L6-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/393.js#L6-L67)

```diff
-       WorldCodeAiNotEnoughGems: () => bp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1521),
-       Op = gp(4544),
-       Dp = gp(1954),
-       ap = gp(1844),
-       Bp = gp(4208),
-       Ip = (gp(66045), gp(1620));
-     const lp = "\0";
- 
-     function bp(pp) {
-       let {
-         gems: op,
-         onCancel: gp,
- ... (46 more removed lines; see GitHub link above)
+       defaultPixelShaderWGSL: () => VJ
+     });
+     var kD = FD(43135),
+       sD = FD(56261),
+       UD = FD(56268),
+       xD = FD(56277),
+       dD = FD(56367),
+       uD = FD(56371);
+     const pD = "oitDeclaration",
+       zD = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     kD.b.IncludesShadersStoreWGSL[pD] || (kD.b.IncludesShadersStoreWGSL[pD] = zD);
+     const jD = {
+       name: pD,
+       shader: zD
+     };
+     var tD = FD(56297),
+ ... (146 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/394.js#L4-L161) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/394.js#L4)

```diff
-   66079: (pp, op, gp) => {
+   56403: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56389: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/394.js#L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/394.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => Op
+       particlesPixelShaderWGSL: () => nD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L165-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L165-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/394.js#L165-L189) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "postprocessVertexShader",
-       zp = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56367),
+       UD = FD(56371),
+       xD = FD(56389),
+       dD = FD(56380),
+       uD = FD(56317),
+       pD = FD(56280),
+       zD = FD(56383),
+       jD = FD(56394),
+       tD = FD(56403),
+       eD = FD(56407),
+       yD = FD(56409),
+       hD = FD(56411);
+     const rD = "geometryRenderingFragment",
+       GD = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     kD.b.IncludesShadersStoreWGSL[rD] || (kD.b.IncludesShadersStoreWGSL[rD] = GD);
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/395.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/395.js#L4)

```diff
-   66083: (pp, op, gp) => {
+   56403: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56389: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L6` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/395.js#L97) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/395.js#L6)

```diff
-       postprocessVertexShader: () => Op
+       skyPixelShaderWGSL: () => GD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L11` → after: `L99-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/395.js#L99-L118) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/395.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "postprocessVertexShader",
-       zp = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56389),
+       UD = FD(56317),
+       xD = FD(56394),
+       dD = FD(56280),
+       uD = FD(56403),
+       pD = FD(56407),
+       zD = FD(56409);
+     const jD = "imageProcessingCompatibility",
+       tD = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
+     kD.b.IncludesShadersStoreWGSL[jD] || (kD.b.IncludesShadersStoreWGSL[jD] = tD);
+     const eD = {
+         name: jD,
+         shader: tD
+       },
+       yD = "skyPixelShader",
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/396.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/396.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/396.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/396.js#L4)

```diff
-   66095: (pp, op, gp) => {
+   56280: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "helperFunctions",
+       UD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   67051: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/396.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/396.js#L6)

```diff
-       lod3DPixelShader: () => Op
+       rgbdDecodePixelShaderWGSL: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/396.js#L21-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lod3DPixelShader",
-       zp = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56280);
+     const UD = "rgbdDecodePixelShader",
+       xD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     kD.b.ShadersStoreWGSL[UD] || (kD.b.ShadersStoreWGSL[UD] = xD);
+     const dD = [sD.b];
+     for (const pD of dD) kD.b.IncludesShadersStoreWGSL[pD.name] || (kD.b.IncludesShadersStoreWGSL[pD.name] = pD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/397.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/397.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/397.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/397.js#L4)

```diff
-   66098: (pp, op, gp) => {
+   56280: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "helperFunctions",
+       UD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   67082: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/397.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/397.js#L6)

```diff
-       lodCubePixelShader: () => Op
+       rgbdEncodePixelShaderWGSL: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/397.js#L21-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/397.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lodCubePixelShader",
-       zp = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56280);
+     const UD = "rgbdEncodePixelShader",
+       xD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     kD.b.ShadersStoreWGSL[UD] || (kD.b.ShadersStoreWGSL[UD] = xD);
+     const dD = [sD.b];
+     for (const pD of dD) kD.b.IncludesShadersStoreWGSL[pD.name] || (kD.b.IncludesShadersStoreWGSL[pD.name] = pD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/398.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/398.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384)

#### 1. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L147) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/398.js#L4)

```diff
-   66102: (pp, op, gp) => {
+   56331: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimation",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56291: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L6` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/398.js#L149) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/398.js#L6)

```diff
-       lodPixelShader: () => Op
+       colorVertexShaderWGSL: () => BD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L11` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/398.js#L151-L167) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/398.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lodPixelShader",
-       zp = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56289),
+       UD = FD(56291),
+       xD = FD(56304),
+       dD = FD(56309),
+       uD = FD(56295),
+       pD = FD(56323),
+       zD = FD(56327),
+       jD = FD(56331),
+       tD = FD(56339),
+       eD = FD(56348),
+       yD = FD(56356);
+     const hD = "colorVertexShader",
+       rD = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+     kD.b.ShadersStoreWGSL[hD] || (kD.b.ShadersStoreWGSL[hD] = rD);
+     const GD = [sD.c, UD.e, xD.d, dD.e, uD.d, pD.d, zD.b, jD.b, tD.d, eD.d, yD.c];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/399.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/399.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/399.js#L4)

```diff
-   66110: (pp, op, gp) => {
+   56339: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56304: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/399.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/399.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => Op
+       particlesVertexShaderWGSL: () => eD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/399.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/399.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lod3DPixelShader",
-       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56304),
+       UD = FD(56309),
+       xD = FD(56317),
+       dD = FD(56339),
+       uD = FD(56348),
+       pD = FD(56358);
+     const zD = "particlesVertexShader",
+       jD = "attribute position: vec3f;attribute color: vec4f;attribute angle: f32;attribute size: vec2f;\n#ifdef ANIMATESHEET\nattribute cellIndex: f32;\n#endif\n#ifndef BILLBOARD\nattribute direction: vec3f;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute direction: vec3f;\n#endif … [truncated]
+     kD.b.ShadersStoreWGSL[zD] || (kD.b.ShadersStoreWGSL[zD] = jD);
+     const tD = [sD.d, UD.e, xD.d, dD.d, uD.d, pD.d];
+     for (const yD of tD) kD.b.IncludesShadersStoreWGSL[yD.name] || (kD.b.IncludesShadersStoreWGSL[yD.name] = yD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/400.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/400.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/400.js#L4)

```diff
-   66119: (pp, op, gp) => {
+   56339: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56304: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/400.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/400.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => Op
+       skyVertexShaderWGSL: () => eD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/400.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/400.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lodCubePixelShader",
-       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56317),
+       UD = FD(56304),
+       xD = FD(56309),
+       dD = FD(56339),
+       uD = FD(56358),
+       pD = FD(56348);
+     const zD = "skyVertexShader",
+       jD = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
+     kD.b.ShadersStoreWGSL[zD] || (kD.b.ShadersStoreWGSL[zD] = jD);
+     const tD = [sD.d, UD.d, xD.e, dD.d, uD.d, pD.d];
+     for (const yD of tD) kD.b.IncludesShadersStoreWGSL[yD.name] || (kD.b.IncludesShadersStoreWGSL[yD.name] = yD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/401.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/401.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/401.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/401.js#L4)

```diff
-   66121: (pp, op, gp) => {
+   56403: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneFragment",
+       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56389: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/401.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/401.js#L6)

```diff
-       lodPixelShaderWGSL: () => Op
+       colorPixelShaderWGSL: () => jD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/401.js#L60-L69) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/401.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "lodPixelShader",
-       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135),
+       sD = FD(56389),
+       UD = FD(56394),
+       xD = FD(56403),
+       dD = FD(56409);
+     const uD = "colorPixelShader",
+       pD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     kD.b.ShadersStoreWGSL[uD] || (kD.b.ShadersStoreWGSL[uD] = pD);
+     const zD = [sD.c, UD.e, xD.d, dD.d];
+     for (const tD of zD) kD.b.IncludesShadersStoreWGSL[tD.name] || (kD.b.IncludesShadersStoreWGSL[tD.name] = tD.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/402.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/402.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/402.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/402.js#L4-L6)

```diff
-   66126: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       passPixelShaderWGSL: () => Op
+   56420: (DD, JD, FD) => {
+     function kD(DD) {
+       return Math.floor(DD / 8)
+     }
+ 
+     function sD(DD) {
+       return 1 << DD % 8
+     }
+     FD.d(JD, {
+       OptimizeIndices: () => xD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/402.js#L15-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/402.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "passPixelShader",
-       zp = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     class UD {
+       constructor(DD) {
+         this.size = DD, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(DD) {
+         if (DD >= this.size) throw new RangeError("Bit index out of range");
+         const JD = kD(DD),
+           FD = sD(DD);
+         return 0 !== (this._byteArray[JD] & FD)
+       }
+       set(DD, JD) {
+         if (DD >= this.size) throw new RangeError("Bit index out of range");
+         const FD = kD(DD),
+           UD = sD(DD);
+         JD ? this._byteArray[FD] |= UD : this._byteArray[FD] &= ~UD
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/403.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/403.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959)

#### 1. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L4-L6` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/403.js#L4-L235) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/403.js#L4-L6)

```diff
-   66128: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       passPixelShader: () => Op
+   66232: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD
+     });
+     var kD = FD(43410),
+       sD = FD(66235);
+     class UD {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = FD, this.XFD = [], this._maxBlockCapacity = JD || 64, this._selectionContent = new kD.e(1024), this._creationFunc = DD
+       }
+       update(DD, JD, FD) {
+         sD.d._CreateBlocks(DD, JD, FD, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       ZFD(DD) {
+         for (let JD = 0; JD < this.blocks.length; JD++) {
+ ... (216 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L8-L11` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/403.js#L237-L243) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/403.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "passPixelShader",
-       zp = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(43283),
+       sD = FD(43276),
+       UD = FD(43287),
+       xD = FD(43604),
+       dD = FD(43434),
+       uD = FD(43115),
+       pD = FD(43481);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L13-L14` → after: `L245-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L245-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/403.js#L245-L4486) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/403.js#L13-L14)

```diff
-       name: Tp,
-       shader: zp
+       internalPickerForMesh: void 0
+     };
+     class jD {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD.e;
+         this.origin = DD, this.direction = JD, this.length = FD, this.epsilon = sD
+       }
+       clone() {
+         return new jD(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kD = jD._TmpVector3[0].LFD(DD.x - FD, DD.y - FD, DD.z - FD),
+           sD = jD._TmpVector3[1].LFD(JD.x + FD, JD.y + FD, JD.z + FD);
+         let UD, xD, dD, uD, pD = 0,
+ ... (4226 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/404.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/404.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915)

#### 1. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/404.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/404.js#L4)

```diff
-   66136: (pp, op, gp) => {
+   66257: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/404.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/404.js#L6)

```diff
-       passCubePixelShaderWGSL: () => Op
+       installImageBitmapTextureLoader: () => pD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/404.js#L8-L64) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/404.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "passCubePixelShader",
-       zp = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43161),
+       sD = FD(43347);
+     (0, sD.v)();
+     var UD = FD(5965);
+ 
+     function xD(DD, JD) {
+       if ("string" === typeof DD) {
+         const FD = (0, UD.k)(DD);
+         return FD ? new Blob([(0, UD.b)(FD.base64)], {
+           type: FD.mimeType || JD
+         }) : null
+       }
+       return DD instanceof Blob ? DD : new Blob([DD], {
+         type: JD
+       })
+     }
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/405.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/405.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/405.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/405.js#L4)

```diff
-   66143: (pp, op, gp) => {
+   67026: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/405.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/405.js#L6)

```diff
-       passCubePixelShader: () => Op
+       WorldCodeAiOutOfUsage: () => cD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/405.js#L8-L74) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/405.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "passCubePixelShader",
-       zp = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(1862),
+       uD = FD(2845),
+       pD = FD(1558),
+       zD = FD(1377),
+       jD = FD(1788),
+       tD = FD(55743),
+       eD = FD(55736),
+       yD = FD(1927),
+       hD = FD(1393),
+       rD = FD(2326);
+     const GD = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L76-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/405.js#L76-L186) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/405.js#L13-L14)

```diff
-       name: Tp,
-       shader: zp
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function qD(DD) {
+       let {
+         title: JD,
+         typedGems: FD,
+         usagePointsPerGem: sD,
+         topUp: uD,
+         extraButtons: pD,
+         onToppedUp: zD,
+         onNotEnoughGems: jD
+       } = DD;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L188-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/405.js#L188-L333) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/405.js#L16)

```diff
-   }
+     var ID = FD(55802);
+     FD(67030);
+ 
+     function cD(DD) {
+       var JD, FD;
+       let {
+         kind: sD,
+         typedGems: eD,
+         onGetHyperRank: yD,
+         onNotEnoughGems: hD,
+         onUseBotXd: rD,
+         onAskChatGpt: LD,
+         onAsk: SD
+       } = DD;
+       const {
+         t: nD
+ ... (130 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/406.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222)

#### 1. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L6` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/406.js#L4-L67) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/406.js#L4-L6)

```diff
-   66151: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
-   }
+   67035: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       WorldCodeAiNotEnoughGems: () => tD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(2326),
+       dD = FD(1862),
+       uD = FD(1755),
+       pD = FD(2449),
+       zD = (FD(67030), FD(1349));
+     const jD = "\0";
+ 
+     function tD(DD) {
+       let {
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/407.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/407.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/407.js#L4-L5)

```diff
-   66156: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   67066: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       postprocessVertexShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "postprocessVertexShader",
+       UD = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/408.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L5)

```diff
-   66158: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   67068: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       postprocessVertexShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "postprocessVertexShader",
+       UD = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/409.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L5)

```diff
-   66161: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   67086: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lod3DPixelShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lod3DPixelShader",
+       UD = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/410.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/410.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   66166: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   67092: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lodCubePixelShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lodCubePixelShader",
+       UD = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/411.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/411.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   66175: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   67097: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lodPixelShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lodPixelShader",
+       UD = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/412.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209)

#### 1. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/412.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   66179: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   67104: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lod3DPixelShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lod3DPixelShader",
+       UD = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/413.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/413.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   66182: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   67112: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lodCubePixelShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lodCubePixelShader",
+       UD = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/414.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/414.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   66184: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   67119: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       lodPixelShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "lodPixelShader",
+       UD = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/415.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649)

#### 1. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/415.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   66188: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   67128: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       passPixelShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "passPixelShader",
+       UD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/416.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/416.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   66195: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   67133: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       passPixelShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "passPixelShader",
+       UD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/417.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/417.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   66204: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   67137: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       passCubePixelShaderWGSL: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "passCubePixelShader",
+       UD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/418.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/418.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   66208: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   67146: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       passCubePixelShader: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "passCubePixelShader",
+       UD = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/419.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   66210: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67154: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/420.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   66218: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   67163: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/421.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   66226: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   67172: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/422.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   66231: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   67177: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/423.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   66235: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   67179: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/424.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   66237: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   67182: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/425.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820)

#### 1. `bundles/preprod.bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   66242: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67186: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/426.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830)

#### 1. `bundles/preprod.bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   66244: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67190: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/427.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   66252: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   67195: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/428.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   66260: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   67202: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/429.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   66267: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   67205: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/430.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   66272: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   67214: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/431.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   66277: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   67223: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/432.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314)

#### 1. `bundles/preprod.bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   66284: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   67230: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/433.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   66287: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   67236: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/434.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155)

#### 1. `bundles/preprod.bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   66294: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   67245: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/435.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   66302: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   67247: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/436.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   66308: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   67254: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/437.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   66312: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   67263: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/438.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de)

#### 1. `bundles/preprod.bloxd.io/chunks/js/438.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5)

```diff
-   66319: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67266: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/439.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/439.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5)

```diff
-   66327: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67268: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/440.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/440.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5)

```diff
-   66332: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   67271: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/441.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/441.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5)

```diff
-   66336: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   67276: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/442.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/442.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5)

```diff
-   66340: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   67278: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/443.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/443.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5)

```diff
-   66349: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   67284: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/444.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/444.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5)

```diff
-   66356: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   67291: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/445.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809)

#### 1. `bundles/preprod.bloxd.io/chunks/js/445.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5)

```diff
-   66363: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   67296: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/446.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/446.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5)

```diff
-   66366: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   67300: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/447.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/447.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233)

#### 1. `bundles/preprod.bloxd.io/chunks/js/447.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/447.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/447.js#L4-L5)

```diff
-   66368: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   67304: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/448.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/448.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444)

#### 1. `bundles/preprod.bloxd.io/chunks/js/448.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/448.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/448.js#L4-L5)

```diff
-   66375: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   67311: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/449.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/449.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/449.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/449.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/449.js#L4-L5)

```diff
-   66380: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   67317: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/450.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/450.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/450.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/450.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/450.js#L4-L5)

```diff
-   66382: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   67322: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/451.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/451.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/451.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/451.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/451.js#L4-L5)

```diff
-   66387: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
+   67324: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/452.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/452.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/452.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/452.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/452.js#L4-L5)

```diff
-   66396: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
+   67329: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/453.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/453.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431)

#### 1. `bundles/preprod.bloxd.io/chunks/js/453.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/453.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/453.js#L4-L5)

```diff
-   66398: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
+   67337: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/454.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/454.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539)

#### 1. `bundles/preprod.bloxd.io/chunks/js/454.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/454.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/454.js#L4-L5)

```diff
-   66403: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
+   67339: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/455.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/455.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653)

#### 1. `bundles/preprod.bloxd.io/chunks/js/455.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/455.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/455.js#L4-L5)

```diff
-   66408: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   67345: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/456.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/456.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/456.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/456.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/456.js#L4-L5)

```diff
-   66410: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
+   67348: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/457.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/457.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/457.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/457.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/457.js#L4-L5)

```diff
-   66418: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
+   67352: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/458.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/458.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/458.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/458.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/458.js#L4-L5)

```diff
-   66426: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   67361: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/459.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/459.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/459.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/459.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/459.js#L4-L5)

```diff
-   66435: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   67366: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/460.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/460.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/460.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/460.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/460.js#L4-L5)

```diff
-   66444: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   67373: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/461.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/461.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/461.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/461.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/461.js#L4-L5)

```diff
-   66449: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
+   67381: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/462.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/462.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/462.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/462.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/462.js#L4-L5)

```diff
-   66453: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
+   67386: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/463.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/463.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364)

#### 1. `bundles/preprod.bloxd.io/chunks/js/463.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/463.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/463.js#L4-L5)

```diff
-   66455: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
+   67393: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/464.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/464.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-657b6bc5ec362baf1c24c6f5204f41ee96bdf559c46487b56d6bc7f109f494db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/464.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-657b6bc5ec362baf1c24c6f5204f41ee96bdf559c46487b56d6bc7f109f494dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-657b6bc5ec362baf1c24c6f5204f41ee96bdf559c46487b56d6bc7f109f494db) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/464.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/464.js#L4-L5)

```diff
-   66458: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
+   67398: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/465.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/465.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0760284832629c74a5cf52d293b20a82bb90a80299a628e09000a5fd2f925042)

#### 1. `bundles/preprod.bloxd.io/chunks/js/465.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0760284832629c74a5cf52d293b20a82bb90a80299a628e09000a5fd2f925042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0760284832629c74a5cf52d293b20a82bb90a80299a628e09000a5fd2f925042) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/465.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/465.js#L4-L5)

```diff
-   66460: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAqCAYAAABGB/BgAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAD4SURBVFiF7ZYxDoJAEEXfqpUFBQfgBsbCg1h4GwsLC09CZ4zxGBYWhhtwAAsTqTRY4CBunMJARjH8hsxfwuezf5ZxKNjcdjnAIT8CMHFjALaXGIDzKQUgCCMA4mDttGf1t … [truncated]
+   67401: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/466.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/466.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f03f8b6b2dd47727310df9db56ab0b017b890250c4ca646a2823a43cefd2772b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/466.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f03f8b6b2dd47727310df9db56ab0b017b890250c4ca646a2823a43cefd2772bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f03f8b6b2dd47727310df9db56ab0b017b890250c4ca646a2823a43cefd2772b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/466.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/466.js#L4-L5)

```diff
-   66462: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zi9SgQxFIVv1lFRwUJQ8V3sV/E93MLGKRQWLAdshBXBYn0IrRadVux8EJEFC0HF37HJwN7sbDIzCSSE83XJ3JvMzZmQzBFkycbZRUFEVHz/EhHRuJ8KXfz66 … [truncated]
+   67403: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/467.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/467.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a69cd6fc736fa363006a761db311d2eee8693026cbe85454ef3e2165ca2805b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/467.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a69cd6fc736fa363006a761db311d2eee8693026cbe85454ef3e2165ca2805bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a69cd6fc736fa363006a761db311d2eee8693026cbe85454ef3e2165ca2805b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/467.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/467.js#L4-L5)

```diff
-   66469: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAx1NSAPri6wA/y8MA1sEa4oTj3EEAAAAAS … [truncated]
+   67409: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/468.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/468.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c22172adcee68dfa4ee0b038a943869ddfe6d7637d96b9d3cfb5524ced07a845)

#### 1. `bundles/preprod.bloxd.io/chunks/js/468.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c22172adcee68dfa4ee0b038a943869ddfe6d7637d96b9d3cfb5524ced07a845R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c22172adcee68dfa4ee0b038a943869ddfe6d7637d96b9d3cfb5524ced07a845) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/468.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/468.js#L4-L5)

```diff
-   66474: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY4wvV/i/TSCfgUWImyFEto4BACzPBDzVKZ6iAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67417: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/469.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/469.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e35eb96b3f7069d4e45fffafa6a9849128f97ab766320452312b3a8fd38b0be)

#### 1. `bundles/preprod.bloxd.io/chunks/js/469.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e35eb96b3f7069d4e45fffafa6a9849128f97ab766320452312b3a8fd38b0beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e35eb96b3f7069d4e45fffafa6a9849128f97ab766320452312b3a8fd38b0be) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/469.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/469.js#L4-L5)

```diff
-   66482: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5ScOes/AwMDw/P0NEbR9v7/DAwMDEwMWAAAyvYGLkl26sMAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67425: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/470.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/470.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb5e8514d7b5988e080c7d88a72b2e6dd199b12341bc4f48f9abb79c0dc17cd2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/470.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb5e8514d7b5988e080c7d88a72b2e6dd199b12341bc4f48f9abb79c0dc17cd2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb5e8514d7b5988e080c7d88a72b2e6dd199b12341bc4f48f9abb79c0dc17cd2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/470.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/470.js#L4-L5)

```diff
-   66489: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAACCAYAAADyxTo3AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEuSURBVCiR7dBNK8MBAIDx579mzMbe/pumLdOWvB3cJ0Y5eD24jYNSCq24oNQuLkzZiMvKMqG0ZG2tVtrBWa0WUiQOa4QwL6UYc3VRPoDnGzw/YXktmDcaDNRW1xDdT/KXN … [truncated]
+   67429: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/471.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/471.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd38a56564e6275cd2ed5c9b3f0b956bf8024e2333553765b947872fec12de22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/471.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd38a56564e6275cd2ed5c9b3f0b956bf8024e2333553765b947872fec12de22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd38a56564e6275cd2ed5c9b3f0b956bf8024e2333553765b947872fec12de22) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/471.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/471.js#L4-L5)

```diff
-   66497: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoqnD+zwAFdR17GdH50suWw/kMDAwMT6MiGUXb+1HEXlcWMjIxUBGwMDAwMCj/eIIiiM7/9/U7UYZR32WEwPPUJEZ0sdeVhRhiRBmGLQKwqaO+N798/ … [truncated]
+   67438: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/472.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/472.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-607cd5f3b02468443c5c28310100c2a52844065adf2001bf5682ad005e83d2d3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/472.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-607cd5f3b02468443c5c28310100c2a52844065adf2001bf5682ad005e83d2d3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-607cd5f3b02468443c5c28310100c2a52844065adf2001bf5682ad005e83d2d3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/472.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/472.js#L4-L5)

```diff
-   66506: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGDSURBVGiB7ZixSgNBEIb/OcZC7IQUgvgivoSNlb0WNl55T5AytfZWNnkJX0QEkYN0wcLgWpiTRVPk7v83DnIfhM1CMjez/8zcsHZ2/5BAML84t8l0Rtlom1piwx+fnhkbM … [truncated]
+   67441: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/473.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/473.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1f424c299f305af519062ee9b1b399f70e7170b12d9d7c6769e519ad7e7ed2e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/473.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1f424c299f305af519062ee9b1b399f70e7170b12d9d7c6769e519ad7e7ed2e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1f424c299f305af519062ee9b1b399f70e7170b12d9d7c6769e519ad7e7ed2e4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/473.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/473.js#L4-L5)

```diff
-   66511: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAJCAYAAAD+WDajAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABMSURBVBiVY3QIZf/f6pvDgA6s43oZmTBEkQDLgdU/GT/YffqPLOidO5uRgYGBgYWBgYFBgJ8Pq068xuK3k4GBgeHDx0+4JXHZiRcAADlyDh3q8hR1AAAAAElFTkSuQmCC" … [truncated]
+   67444: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/474.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/474.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f56c5c53fa51984fe2280f1e890c97d65d033782b88783e041398a16aed46c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/474.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f56c5c53fa51984fe2280f1e890c97d65d033782b88783e041398a16aed46c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f56c5c53fa51984fe2280f1e890c97d65d033782b88783e041398a16aed46c6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/474.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/474.js#L4-L5)

```diff
-   66518: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAJCAYAAAAPU20uAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABfSURBVBiVYwzKkvnPgAbevX7NwMDAwNDqm8PAwsvLgiL5+fMfFD4LugBM94HVPxk/2H36z4RuPDIQ4OdjwKuAgYEB0w3vXqMpQHfDgdU/GWHsDx8/4bdCgJ+PkAsYGAA3k … [truncated]
+   67451: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/475.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/475.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2b711d597929146667e139732e412163831e388a342220e543c7fade1183f5f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/475.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2b711d597929146667e139732e412163831e388a342220e543c7fade1183f5f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2b711d597929146667e139732e412163831e388a342220e543c7fade1183f5f7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/475.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/475.js#L4-L5)

```diff
-   66525: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH0SURBVEiJzVQxiNRAFH0jKbYRDQjCapmBRVmLS5FKBiFXWITbZkGwTSPYbW21rXZXpt0qzcqVN3AM2qTwilvuWIilLiwIWdlmu2/hTpxNsu54pPA1yc//w38v//1hPFXUD … [truncated]
+   67459: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/476.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/476.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37ff9e1aad8b85de13c1735003059875ec1567357e223e7832725c0c271892b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/476.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37ff9e1aad8b85de13c1735003059875ec1567357e223e7832725c0c271892b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37ff9e1aad8b85de13c1735003059875ec1567357e223e7832725c0c271892b5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/476.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/476.js#L4-L5)

```diff
-   66534: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAABCAYAAAAMwoR9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAwSURBVAiZASUA2v8A/wCZ/x+Rpf//ADP//wAA/8z////l/fP/P+/J/yWrwf/M/zP/t8EZO2UdOzkAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.14287 … [truncated]
+   67465: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/477.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/477.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bade4c2b04afd49064e818f264d07d3bfeec117eb0548244238caf5b3f4c979)

#### 1. `bundles/preprod.bloxd.io/chunks/js/477.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bade4c2b04afd49064e818f264d07d3bfeec117eb0548244238caf5b3f4c979R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bade4c2b04afd49064e818f264d07d3bfeec117eb0548244238caf5b3f4c979) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/477.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/477.js#L4-L5)

```diff
-   66539: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAElSURBVFiFY2SgEOisP/wfn/yVQFtGepjJRKolgxWMemSwAZaBdgADAwOD0tTtKHni27MvJKm/l+3JOBoj1ARcUjwUmzFsYoTR++PZ/wwMDAyz+dRRJFI/3UTh00p+K78xy … [truncated]
+   67468: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/478.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/478.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-572add67711074ab229d344963cc31fd71d2473691d25fb0960610156e6fe45c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/478.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-572add67711074ab229d344963cc31fd71d2473691d25fb0960610156e6fe45cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-572add67711074ab229d344963cc31fd71d2473691d25fb0960610156e6fe45c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/478.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/478.js#L4-L5)

```diff
-   66545: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIQSURBVGiB7ZgxS8NAFMffSZKCgp/CwcHJwUUHJyMoitWhKIibg5uDk2NnJx3ERQSlg61YWjWC0sXVydFPUVBoUoiDPchdc3dJ7mhDeL/tkutd3/vf5d79CWhSWV8Oo+1aq … [truncated]
+   67476: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAqCAYAAABGB/BgAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAD4SURBVFiF7ZYxDoJAEEXfqpUFBQfgBsbCg1h4GwsLC09CZ4zxGBYWhhtwAAsTqTRY4CBunMJARjH8hsxfwuezf5ZxKNjcdjnAIT8CMHFjALaXGIDzKQUgCCMA4mDttGf1t … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/479.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/479.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3da8f4cb2d62d20ed3a49aef9b2699c27f78be170ee4a785dd080beab8c91348)

#### 1. `bundles/preprod.bloxd.io/chunks/js/479.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3da8f4cb2d62d20ed3a49aef9b2699c27f78be170ee4a785dd080beab8c91348R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3da8f4cb2d62d20ed3a49aef9b2699c27f78be170ee4a785dd080beab8c91348) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/479.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/479.js#L4-L5)

```diff
-   66550: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAPWSURBVFiF3ZdbaBxlFIC/TWazk73imDQslazUEmgDqVECsSEPgkEQKfrQIl5AWSo2pn2xt9gmkiamaWy9NAEjkjSUIDFRlAh98TG0DyoI4oulxiRGI9ZOdrM7k393NqwP6 … [truncated]
+   67483: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zi9SgQxFIVv1lFRwUJQ8V3sV/E93MLGKRQWLAdshBXBYn0IrRadVux8EJEFC0HF37HJwN7sbDIzCSSE83XJ3JvMzZmQzBFkycbZRUFEVHz/EhHRuJ8KXfz66 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/480.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/480.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aebd9a505314e6dab558b2898de87917f0461416b4e4e7a778d2fc923031fc00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/480.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aebd9a505314e6dab558b2898de87917f0461416b4e4e7a778d2fc923031fc00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aebd9a505314e6dab558b2898de87917f0461416b4e4e7a778d2fc923031fc00) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/480.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/480.js#L4-L5)

```diff
-   66555: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAA4CAYAAABQZsDpAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANySURBVGiB3Vm/ixNREJ7Vl8idtlaKhYU2AbFI5X9wcCBYCWdznCJaWAQhYHGkOBBF8BoRUZsE0gpC/gOrCBKwkCvsrGz1DpM9ziKZ9e28eTsvu7NJ3K/Jj/dr9n3fzHszG … [truncated]
+   67486: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAx1NSAPri6wA/y8MA1sEa4oTj3EEAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/481.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/481.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc320a1c9f906e7184a572bb9067279984b5abed0dcc31a36f1fc47263458ac6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/481.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc320a1c9f906e7184a572bb9067279984b5abed0dcc31a36f1fc47263458ac6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fc320a1c9f906e7184a572bb9067279984b5abed0dcc31a36f1fc47263458ac6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/481.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/481.js#L4-L5)

```diff
-   66563: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAANCAYAAABy6+R8AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB4SURBVCiRY2AYfoARXcAixuo/AwMDw9fXHxjYuDkYGBgYGH59/cHALSrAwMDAwHBiyTFGFlymXd55DcVAmGFYga67Fk5JmBwTugTMSdgATA5DEzEAQ9Ovrz9wKobJYWjiF … [truncated]
+   67490: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY4wvV/i/TSCfgUWImyFEto4BACzPBDzVKZ6iAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/482.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/482.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6b9b69ce62447562db1373e4694e95c8307771c59ca306ae15000ca6448fa47d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/482.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6b9b69ce62447562db1373e4694e95c8307771c59ca306ae15000ca6448fa47dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6b9b69ce62447562db1373e4694e95c8307771c59ca306ae15000ca6448fa47d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/482.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/482.js#L4-L5)

```diff
-   66569: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE0AAAABCAYAAACbkyOnAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEXSURBVBiVdcE9LwNhAMDxv/Z6KvdSvZ6USNOIRGKxiEnEYkMHpn4BC0obiUlj8tZSX0BCTJKGIDZWwiYMEglhs5RGe889pz0+gd+vZWOv/DuSVDAtm8rtOTfqEPePOaT0M … [truncated]
+   67494: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5ScOes/AwMDw/P0NEbR9v7/DAwMDEwMWAAAyvYGLkl26sMAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/483.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/483.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f17cb297cd08efd81195b3a9a55ff49f6d573ada6096a054ef97b38ea9d1c1bd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/483.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f17cb297cd08efd81195b3a9a55ff49f6d573ada6096a054ef97b38ea9d1c1bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f17cb297cd08efd81195b3a9a55ff49f6d573ada6096a054ef97b38ea9d1c1bd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/483.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/483.js#L4-L5)

```diff
-   66574: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAABCAYAAADq6085AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVAiZATEAzv8B9Ke5//lBEQD1VWYA0wwrADMxNQDo4N4AC/P/ACOSdACgm5kANVRKAPLu7AAGX5UAEdoULN8RPVsAAAAASUVORK5CYII=","alphaCutoff":0,"ve … [truncated]
+   67502: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAACCAYAAADyxTo3AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEuSURBVCiR7dBNK8MBAIDx579mzMbe/pumLdOWvB3cJ0Y5eD24jYNSCq24oNQuLkzZiMvKMqG0ZG2tVtrBWa0WUiQOa4QwL6UYc3VRPoDnGzw/YXktmDcaDNRW1xDdT/KXN … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/484.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/484.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e38684d87089a8f364a513124ea9154b3a871672dab5902567af142a59994d43)

#### 1. `bundles/preprod.bloxd.io/chunks/js/484.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e38684d87089a8f364a513124ea9154b3a871672dab5902567af142a59994d43R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e38684d87089a8f364a513124ea9154b3a871672dab5902567af142a59994d43) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/484.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/484.js#L4-L5)

```diff
-   66583: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAAANCAYAAACjDOAMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJjSURBVFiF7ZbNS1RhFIefiaCU/IohSxsiBElosBknN8L4BS10lYES2N6dK/FvCFftZm8gBuZqWgh9KLRJU0MhGQiRsdFksJpkRlenhZ7hXufet7mzqrjP8j7vub/FgcMPf … [truncated]
+   67510: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoqnD+zwAFdR17GdH50suWw/kMDAwMT6MiGUXb+1HEXlcWMjIxUBGwMDAwMCj/eIIiiM7/9/U7UYZR32WEwPPUJEZ0sdeVhRhiRBmGLQKwqaO+N798/ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/485.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/485.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2bf423de9d348f6815e5a3564cd3518375f5e60826a799fae9fb01d002def768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/485.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2bf423de9d348f6815e5a3564cd3518375f5e60826a799fae9fb01d002def768R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2bf423de9d348f6815e5a3564cd3518375f5e60826a799fae9fb01d002def768) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/485.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/485.js#L4-L5)

```diff
-   66589: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
+   67516: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGDSURBVGiB7ZixSgNBEIb/OcZC7IQUgvgivoSNlb0WNl55T5AytfZWNnkJX0QEkYN0wcLgWpiTRVPk7v83DnIfhM1CMjez/8zcsHZ2/5BAML84t8l0Rtlom1piwx+fnhkbM … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/486.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/486.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18cddeb4423146d063034e1d1529b0d329cd198b96833500c3db88d8ed39f68c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/486.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18cddeb4423146d063034e1d1529b0d329cd198b96833500c3db88d8ed39f68cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18cddeb4423146d063034e1d1529b0d329cd198b96833500c3db88d8ed39f68c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/486.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/486.js#L4-L5)

```diff
-   66594: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABCSURBVBiVY1RSVv7PAAWXr1yHMRl0dTTh7Ht37zIyMRAJiFbI+PX7L7jVyNYhO4Obk40GVrPgsg5ZnCQTiVZINAAAQoERlZZrqhQAAAAASUVORK5CYII=","alphaCutof … [truncated]
+   67522: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAJCAYAAAD+WDajAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABMSURBVBiVY3QIZf/f6pvDgA6s43oZmTBEkQDLgdU/GT/YffqPLOidO5uRgYGBgYWBgYFBgJ8Pq068xuK3k4GBgeHDx0+4JXHZiRcAADlyDh3q8hR1AAAAAElFTkSuQmCC" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/487.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/487.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4589c99e200e0dc7c5f8a4402f845751c35df726310f6b14bc1251e087aa6e3e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/487.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4589c99e200e0dc7c5f8a4402f845751c35df726310f6b14bc1251e087aa6e3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4589c99e200e0dc7c5f8a4402f845751c35df726310f6b14bc1251e087aa6e3e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/487.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/487.js#L4-L5)

```diff
-   66601: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC+SURBVEiJY2xpn/qfgQhQU5nNSIra/XMz/jMwMDA4Js9gZCJGE6WABcaYN6cPq4KklCI4+/2bV0Qb7Jg8gxHDEmJAb28jIxHKMABJlpASJ8h8+sYJMYCUOCHbEorjBDkV4 … [truncated]
+   67528: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAJCAYAAAAPU20uAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABfSURBVBiVYwzKkvnPgAbevX7NwMDAwNDqm8PAwsvLgiL5+fMfFD4LugBM94HVPxk/2H36z4RuPDIQ4OdjwKuAgYEB0w3vXqMpQHfDgdU/GWHsDx8/4bdCgJ+PkAsYGAA3k … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/488.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/488.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be55353699767a357ca6a51b7c53fc3460d4586a53f4c69c96562889fc7ebd2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/488.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be55353699767a357ca6a51b7c53fc3460d4586a53f4c69c96562889fc7ebd2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be55353699767a357ca6a51b7c53fc3460d4586a53f4c69c96562889fc7ebd2e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/488.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/488.js#L4-L5)

```diff
-   66603: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIFSURBVHic7ZqxTsMwEIYvKB0qWgkydOlD8QJsDIihsMDUuRsLYkAMSAyIjYFXKluHgMjgSqkE01Wpm4vj2GkJ/r+lSez/0ub+XGLXETny/Pr2U9xXSlX27/f7G/vc36ST4 … [truncated]
+   67532: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH0SURBVEiJzVQxiNRAFH0jKbYRDQjCapmBRVmLS5FKBiFXWITbZkGwTSPYbW21rXZXpt0qzcqVN3AM2qTwilvuWIilLiwIWdlmu2/hTpxNsu54pPA1yc//w38v//1hPFXUD … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/489.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/489.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ca2930688c6cab66257a5b2e09a3ae7db8cf2aa1ecf818343e9837291018ff65)

#### 1. `bundles/preprod.bloxd.io/chunks/js/489.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ca2930688c6cab66257a5b2e09a3ae7db8cf2aa1ecf818343e9837291018ff65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ca2930688c6cab66257a5b2e09a3ae7db8cf2aa1ecf818343e9837291018ff65) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/489.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/489.js#L4-L5)

```diff
-   66605: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAA5CAYAAACCsf3qAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFpSURBVGiB7drPbcIwFAbw98DqhVM40xWyAwsUiRVYoWOwAitEogt0h64A5xYhIapKNBx4QeAq9R/sxIm+380ScYL5/CJjM3maf5TlbTsbX5pfn+zb5b+KnON0LBQR0frn/ … [truncated]
+   67541: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAABCAYAAAAMwoR9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAwSURBVAiZASUA2v8A/wCZ/x+Rpf//ADP//wAA/8z////l/fP/P+/J/yWrwf/M/zP/t8EZO2UdOzkAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.14287 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/490.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/490.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ae8ab0581f17e5a1dc287121cbfadf9b5391ddc1082e8b0639e95cadf8807a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/490.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ae8ab0581f17e5a1dc287121cbfadf9b5391ddc1082e8b0639e95cadf8807a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3ae8ab0581f17e5a1dc287121cbfadf9b5391ddc1082e8b0639e95cadf8807a1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/490.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/490.js#L4-L5)

```diff
-   66608: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY5ieLf7/8yqV/79fGfzvmLvmPwBVswq9s1wBAAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[1,0.52644,0.3074,1,0.52644,0.3074,1 … [truncated]
+   67543: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAElSURBVFiFY2SgEOisP/wfn/yVQFtGepjJRKolgxWMemSwAZaBdgADAwOD0tTtKHni27MvJKm/l+3JOBoj1ARcUjwUmzFsYoTR++PZ/wwMDAyz+dRRJFI/3UTh00p+K78xy … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/491.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/491.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9bdc0563b0f936e5aea8f6740b92ae54e68c98a12e5df6eb809db67458a384f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/491.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9bdc0563b0f936e5aea8f6740b92ae54e68c98a12e5df6eb809db67458a384fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9bdc0563b0f936e5aea8f6740b92ae54e68c98a12e5df6eb809db67458a384f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/491.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/491.js#L4-L5)

```diff
-   66612: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHfSURBVEiJ7VS/S0JRGD03nsMbtAYhSMc3RKTDa4xQJApaAgWXVgfbbG9sbHARHPwLHhi0BElIEo41aIiDYwbCG8w3OPjgNlyvXt+75e3H0NBZLt/9vne/891z3iWOZVA9F … [truncated]
+   67551: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIQSURBVGiB7ZgxS8NAFMffSZKCgp/CwcHJwUUHJyMoitWhKIibg5uDk2NnJx3ERQSlg61YWjWC0sXVydFPUVBoUoiDPchdc3dJ7mhDeL/tkutd3/vf5d79CWhSWV8Oo+1aq … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/492.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/492.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a394ab85cff2235d97e6b875524d959fb84ae8ba983693342be94acf41e59612)

#### 1. `bundles/preprod.bloxd.io/chunks/js/492.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a394ab85cff2235d97e6b875524d959fb84ae8ba983693342be94acf41e59612R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a394ab85cff2235d97e6b875524d959fb84ae8ba983693342be94acf41e59612) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/492.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/492.js#L4-L5)

```diff
-   66620: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAABCAYAAADjAO9DAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAqSURBVAiZY7wxWe6/+oJqBgaGswwMDGcZrkz8xiAuxsLAeeE7A09YKQMAwl8KmURuPDUAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.85713,0.70382 … [truncated]
+   67560: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAPWSURBVFiF3ZdbaBxlFIC/TWazk73imDQslazUEmgDqVECsSEPgkEQKfrQIl5AWSo2pn2xt9gmkiamaWy9NAEjkjSUIDFRlAh98TG0DyoI4oulxiRGI9ZOdrM7k393NqwP6 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/493.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/493.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae58ef6d378f18ad7bee69c51ecef583e09080bfe05829bfa0aa2254b26ed2a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/493.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae58ef6d378f18ad7bee69c51ecef583e09080bfe05829bfa0aa2254b26ed2a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae58ef6d378f18ad7bee69c51ecef583e09080bfe05829bfa0aa2254b26ed2a5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/493.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/493.js#L4-L5)

```diff
-   66624: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEbSURBVFiF7ZgxCsJAEEVnJAomNoKFWIjnEESs9BKezktoJSJYeQE7sQgWgk2SwhRrIQlOUNewWV2Ged3mh00m/082GwRDbpuB+qQ3xkf8xZy1shdxFSnENbx/3wAAwHXRI … [truncated]
+   67565: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAA4CAYAAABQZsDpAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANySURBVGiB3Vm/ixNREJ7Vl8idtlaKhYU2AbFI5X9wcCBYCWdznCJaWAQhYHGkOBBF8BoRUZsE0gpC/gOrCBKwkCvsrGz1DpM9ziKZ9e28eTsvu7NJ3K/Jj/dr9n3fzHszG … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/494.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/494.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c33cede0793c160125c9f481c10be9f5742a239930bf6e28e8d3fab6bc21d1ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/494.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c33cede0793c160125c9f481c10be9f5742a239930bf6e28e8d3fab6bc21d1aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c33cede0793c160125c9f481c10be9f5742a239930bf6e28e8d3fab6bc21d1ae) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/494.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/494.js#L4-L5)

```diff
-   66627: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANISURBVFiF5ZdLaFNZHMZ/uT1tzA2tqKtKQi1DFoUxLoTioiFZdOGgdlYKAelipCMM1BcUfNWFRSyKD9DFuIizcgozqxGDWCjMYBdVEUYRgq3QJykucmnU3NR7c42LJtfXv … [truncated]
+   67570: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAANCAYAAABy6+R8AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB4SURBVCiRY2AYfoARXcAixuo/AwMDw9fXHxjYuDkYGBgYGH59/cHALSrAwMDAwHBiyTFGFlymXd55DcVAmGFYga67Fk5JmBwTugTMSdgATA5DEzEAQ9Ovrz9wKobJYWjiF … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/495.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/495.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-97fab081f1da92b45bec13c8b15032845e989d01b6d9e4e321a53d81da7a285f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/495.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-97fab081f1da92b45bec13c8b15032845e989d01b6d9e4e321a53d81da7a285fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-97fab081f1da92b45bec13c8b15032845e989d01b6d9e4e321a53d81da7a285f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/495.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/495.js#L4-L5)

```diff
-   66633: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAF9SURBVGiB7ZjfSsMwFMZPTbCo2/CFxH8wmTK88F288tLXmSIiw4ET6Rttw1HZrDcpNLFL2iaQEL7fXdqcNidfTpN+CVlyNrwuiIi2mw0REWXzWaLrf3IxLIiIGOdUjSs5P … [truncated]
+   67573: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE0AAAABCAYAAACbkyOnAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEXSURBVBiVdcE9LwNhAMDxv/Z6KvdSvZ6USNOIRGKxiEnEYkMHpn4BC0obiUlj8tZSX0BCTJKGIDZWwiYMEglhs5RGe889pz0+gd+vZWOv/DuSVDAtm8rtOTfqEPePOaT0M … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/496.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/496.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c1f0360f7808ad9d0196a3ecf06cc3998613729b393f271170c69ca2da0fccae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/496.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c1f0360f7808ad9d0196a3ecf06cc3998613729b393f271170c69ca2da0fccaeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c1f0360f7808ad9d0196a3ecf06cc3998613729b393f271170c69ca2da0fccae) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/496.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/496.js#L4-L5)

```diff
-   66638: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAFyYoAOvp6gD+8e4AzmUa4gxrmFAAAAAAS … [truncated]
+   67578: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAABCAYAAADq6085AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVAiZATEAzv8B9Ke5//lBEQD1VWYA0wwrADMxNQDo4N4AC/P/ACOSdACgm5kANVRKAPLu7AAGX5UAEdoULN8RPVsAAAAASUVORK5CYII=","alphaCutoff":0,"ve … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/497.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/497.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-084e4cbad7210df8b20294cb440bc630066369c8551709cb0a0383108ed77e43)

#### 1. `bundles/preprod.bloxd.io/chunks/js/497.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-084e4cbad7210df8b20294cb440bc630066369c8551709cb0a0383108ed77e43R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-084e4cbad7210df8b20294cb440bc630066369c8551709cb0a0383108ed77e43) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/497.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/497.js#L4-L5)

```diff
-   66644: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY7RyWfaf+d8CBh5eXoZ38S0MADX5Bb3RlRVIAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67584: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAAANCAYAAACjDOAMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJjSURBVFiF7ZbNS1RhFIefiaCU/IohSxsiBElosBknN8L4BS10lYES2N6dK/FvCFftZm8gBuZqWgh9KLRJU0MhGQiRsdFksJpkRlenhZ7hXufet7mzqrjP8j7vub/FgcMPf … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/498.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/498.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-019e48ca191e18d1ec8989c4861bd1243d91a405a30cedd69a1e96cc1a9d8bc3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/498.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-019e48ca191e18d1ec8989c4861bd1243d91a405a30cedd69a1e96cc1a9d8bc3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-019e48ca191e18d1ec8989c4861bd1243d91a405a30cedd69a1e96cc1a9d8bc3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/498.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/498.js#L4-L5)

```diff
-   66651: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFsAAAACCAYAAAA3t6CmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFoSURBVCiR7dDLK+QBAMDx70/jOfPzmt+MRmRkkvcjW5tGxq4cLOawTsNBKYUUF4/IZRwYMbub04iMsG0SGTalSVzVlJYUicM0K4SfR5QxxtVxL3vz+RM+wtiUM6jTasnKy … [truncated]
+   67591: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/499.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/499.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3374f0935d879b2d36ece974687de19ad5cc49b588782b5196aacda50421b5d8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/499.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3374f0935d879b2d36ece974687de19ad5cc49b588782b5196aacda50421b5d8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3374f0935d879b2d36ece974687de19ad5cc49b588782b5196aacda50421b5d8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/499.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/499.js#L4-L5)

```diff
-   66655: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACjSURBVDiNY2RgYGDoTTf8zwAFxTPPM6LzQ6IT4HwGBgaGNUsXMNo6uaGIHd63i5GJgYqAhYGBgUGC8xuKIDr/x/fvRBlGfZcRAlvWrWREFzu8bxeGGFGGYYsAbOqo780vX … [truncated]
+   67597: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABCSURBVBiVY1RSVv7PAAWXr1yHMRl0dTTh7Ht37zIyMRAJiFbI+PX7L7jVyNYhO4Obk40GVrPgsg5ZnCQTiVZINAAAQoERlZZrqhQAAAAASUVORK5CYII=","alphaCutof … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/500.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/500.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b648695c0cfe2c334583a805dd3b8447cf3d1017e7b6ba13bcf5dfc1f0346ff7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/500.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b648695c0cfe2c334583a805dd3b8447cf3d1017e7b6ba13bcf5dfc1f0346ff7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b648695c0cfe2c334583a805dd3b8447cf3d1017e7b6ba13bcf5dfc1f0346ff7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/500.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/500.js#L4-L5)

```diff
-   66664: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGQSURBVGiB7ZivT8QwFMffuCVLSI6/gF8GwykECf8BAocgQeERJBgwJzEo3HkUrigEfwXqMBggE2guIVmyMMR1yb2ya7e1SZvm+3Hd3tv23ndN229ClpxcbFRERGVZERGRm … [truncated]
+   67600: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC+SURBVEiJY2xpn/qfgQhQU5nNSIra/XMz/jMwMDA4Js9gZCJGE6WABcaYN6cPq4KklCI4+/2bV0Qb7Jg8gxHDEmJAb28jIxHKMABJlpASJ8h8+sYJMYCUOCHbEorjBDkV4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/501.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/501.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e8e46342cb425b6e21240b3dc7ba21bdcc6880ba84a56169308f4fe2a4e7aa1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/501.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e8e46342cb425b6e21240b3dc7ba21bdcc6880ba84a56169308f4fe2a4e7aa1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e8e46342cb425b6e21240b3dc7ba21bdcc6880ba84a56169308f4fe2a4e7aa1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/501.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/501.js#L4-L5)

```diff
-   66667: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAFTbLAOjp+AAD4T0A0BkZ4rm59cYAAAAAS … [truncated]
+   67608: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIFSURBVHic7ZqxTsMwEIYvKB0qWgkydOlD8QJsDIihsMDUuRsLYkAMSAyIjYFXKluHgMjgSqkE01Wpm4vj2GkJ/r+lSez/0ub+XGLXETny/Pr2U9xXSlX27/f7G/vc36ST4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/502.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/502.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470f0e4db51862da7e85b6e5a095ad134739108e637849c318b36100720e0038)

#### 1. `bundles/preprod.bloxd.io/chunks/js/502.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470f0e4db51862da7e85b6e5a095ad134739108e637849c318b36100720e0038R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470f0e4db51862da7e85b6e5a095ad134739108e637849c318b36100720e0038) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/502.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/502.js#L4-L5)

```diff
-   66676: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZYzzttfd/u0I8Ay8vC8M2gXwGADicBSzq4ZO6AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67616: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAA5CAYAAACCsf3qAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFpSURBVGiB7drPbcIwFAbw98DqhVM40xWyAwsUiRVYoWOwAitEogt0h64A5xYhIapKNBx4QeAq9R/sxIm+380ScYL5/CJjM3maf5TlbTsbX5pfn+zb5b+KnON0LBQR0frn/ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/503.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/503.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b72425a92904e04f3bfbf6f2f592b06427a8b24372215418c9593c6262059b3e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/503.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b72425a92904e04f3bfbf6f2f592b06427a8b24372215418c9593c6262059b3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b72425a92904e04f3bfbf6f2f592b06427a8b24372215418c9593c6262059b3e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/503.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/503.js#L4-L5)

```diff
-   66684: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY4wvV/jPwMDAsLDzAWNQlsx/BgYGBiYGLAAAv+IF21V42BkAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67625: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY5ieLf7/8yqV/79fGfzvmLvmPwBVswq9s1wBAAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[1,0.52644,0.3074,1,0.52644,0.3074,1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/504.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/504.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-464ba3dab0c2db0db3fb5e5185afbd45d7a7017c2b31976f44fe54d7bb597871)

#### 1. `bundles/preprod.bloxd.io/chunks/js/504.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-464ba3dab0c2db0db3fb5e5185afbd45d7a7017c2b31976f44fe54d7bb597871R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-464ba3dab0c2db0db3fb5e5185afbd45d7a7017c2b31976f44fe54d7bb597871) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/504.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/504.js#L4-L5)

```diff
-   66692: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHLSURBVHic7ZqxSsRAEIb/HItEA0rgsL/WRiyusdFKRBtBsPcd7K72OewFwUaRVFqnOHwCX0AIHpxcIZzFuSEkmxicxLnczNdcuGWyw5/J7mxmPDAzvD6cA8D77Kswdv80B … [truncated]
+   67628: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHfSURBVEiJ7VS/S0JRGD03nsMbtAYhSMc3RKTDa4xQJApaAgWXVgfbbG9sbHARHPwLHhi0BElIEo41aIiDYwbCG8w3OPjgNlyvXt+75e3H0NBZLt/9vne/891z3iWOZVA9F … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/505.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/505.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-41ca223ec48bb48b37e80be992a99b4446740897cf96af5aa878760507534ba0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/505.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-41ca223ec48bb48b37e80be992a99b4446740897cf96af5aa878760507534ba0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-41ca223ec48bb48b37e80be992a99b4446740897cf96af5aa878760507534ba0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/505.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/505.js#L4-L5)

```diff
-   66698: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFcAAAACCAYAAAAti0AoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFQSURBVCiR7dDLK8MBAMDx70/z3H5e+22aCFnyDOfJPHLwPHAaB6UUWnHxiFx2mSlDThOZPJJkGVKSuKqVkCKh1ghhHlE25uro4OjzJ3yEsSl7QKNWk5megXPHxW/Mjrp59 … [truncated]
+   67637: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAABCAYAAADjAO9DAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAqSURBVAiZY7wxWe6/+oJqBgaGswwMDGcZrkz8xiAuxsLAeeE7A09YKQMAwl8KmURuPDUAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.85713,0.70382 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/506.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/506.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-318642d69fc5d7c4f54b4840ac05e243d3e6db257043db35dee2a145956a5c92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/506.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-318642d69fc5d7c4f54b4840ac05e243d3e6db257043db35dee2a145956a5c92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-318642d69fc5d7c4f54b4840ac05e243d3e6db257043db35dee2a145956a5c92) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/506.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/506.js#L4-L5)

```diff
-   66706: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACiSURBVDiNY2RgYGCYVKj6nwEK8vpvM6LzM1uU4XwGBgaG6TV3GYOyZFDE1k17wsjEQEXAwsDAwCD8H9VMdP6P7/+IMoz6LiME5rfeZ0QXWzftCYYYUYZhiwBs6qjvzS9fv … [truncated]
+   67639: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEbSURBVFiF7ZgxCsJAEEVnJAomNoKFWIjnEESs9BKezktoJSJYeQE7sQgWgk2SwhRrIQlOUNewWV2Ged3mh00m/082GwRDbpuB+qQ3xkf8xZy1shdxFSnENbx/3wAAwHXRI … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/507.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/507.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d857b61df0a9e328c41799c664580dda487e258058bebe11face406cdcd5845)

#### 1. `bundles/preprod.bloxd.io/chunks/js/507.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d857b61df0a9e328c41799c664580dda487e258058bebe11face406cdcd5845R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d857b61df0a9e328c41799c664580dda487e258058bebe11face406cdcd5845) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/507.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/507.js#L4-L5)

```diff
-   66713: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGDSURBVGiB7ZgxTsNAEEX/WKN0uUEKKiouwDUiUdOnoqNLQUcFlXsqiki+BhegokKRb+Auitg0MVpBitj/24yQnxRtVkrGM/tnxqO19fNNAsHD3caWqwVloypriQ1//3hjb … [truncated]
+   67645: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANISURBVFiF5ZdLaFNZHMZ/uT1tzA2tqKtKQi1DFoUxLoTioiFZdOGgdlYKAelipCMM1BcUfNWFRSyKD9DFuIizcgozqxGDWCjMYBdVEUYRgq3QJykucmnU3NR7c42LJtfXv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/508.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/508.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f0ffe24775abd4b858cf530ebe9079c345af193d0627f2a386495cc9f2d98ec5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/508.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f0ffe24775abd4b858cf530ebe9079c345af193d0627f2a386495cc9f2d98ec5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f0ffe24775abd4b858cf530ebe9079c345af193d0627f2a386495cc9f2d98ec5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/508.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/508.js#L4-L5)

```diff
-   66721: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY/T0D/7PwMDAsH3jWkZbJ7f/DAwMDEwMWAAAvTcFyNvAMsUAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67654: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAF9SURBVGiB7ZjfSsMwFMZPTbCo2/CFxH8wmTK88F288tLXmSIiw4ET6Rttw1HZrDcpNLFL2iaQEL7fXdqcNidfTpN+CVlyNrwuiIi2mw0REWXzWaLrf3IxLIiIGOdUjSs5P … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/509.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/509.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae3a13472be3d0f678aff6443d6307ee714bdf85caf8365594cd741fb429718d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/509.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae3a13472be3d0f678aff6443d6307ee714bdf85caf8365594cd741fb429718dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ae3a13472be3d0f678aff6443d6307ee714bdf85caf8365594cd741fb429718d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/509.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/509.js#L4-L5)

```diff
-   66729: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZgxTsNAEEX/WCNX5CzAAdKkiERFwT0okDgFEgX3oEAUkSzhxgcAzuJUbpYmRitIYft/hxHyk6LNSsl4Zv/MeLR2e3efQPD0+GDrzZay0dSVxIa/f3wyNmQ0d … [truncated]
+   67658: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAFyYoAOvp6gD+8e4AzmUa4gxrmFAAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/510.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/510.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-491a1c665de7489bd09a319517052ea9ed25210ff1ed70bbe76681904f0aec39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/510.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-491a1c665de7489bd09a319517052ea9ed25210ff1ed70bbe76681904f0aec39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-491a1c665de7489bd09a319517052ea9ed25210ff1ed70bbe76681904f0aec39) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/510.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/510.js#L4-L5)

```diff
-   66737: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAxCAYAAAChzEtEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH4SURBVGiB7Zg/S8NAGMafSAYtiJRrqkJWJ510ci3oVB0K7VLpVugo/QT9BMVRcBAEFwUHcXJwdXPSQQQnh9o2FBG61kEupPmf3OV6B/lN13C9vHn63HtPqj0+f8zAwOH+l … [truncated]
+   67665: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY7RyWfaf+d8CBh5eXoZ38S0MADX5Bb3RlRVIAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/511.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/511.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-72c66029aca44845f1e7cb03cbea981bea1e9249fbf3edecfbbe3128fe639d49)

#### 1. `bundles/preprod.bloxd.io/chunks/js/511.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-72c66029aca44845f1e7cb03cbea981bea1e9249fbf3edecfbbe3128fe639d49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-72c66029aca44845f1e7cb03cbea981bea1e9249fbf3edecfbbe3128fe639d49) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/511.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/511.js#L4-L5)

```diff
-   66739: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAxCAYAAAChzEtEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH7SURBVGiB7Zg/SMNAGMVfJIMWREqaqpBJcNJJJweXgk4VpNAuhU4WOndy7OjUWXATXBTEwcnB1UFw0kGETh1q21BE6FoHuZDmf3J36R3kN13D9fLl9d13L1WeXr5moOD4Y … [truncated]
+   67669: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFsAAAACCAYAAAA3t6CmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFoSURBVCiR7dDLK+QBAMDx70/jOfPzmt+MRmRkkvcjW5tGxq4cLOawTsNBKYUUF4/IZRwYMbub04iMsG0SGTalSVzVlJYUicM0K4SfR5QxxtVxL3vz+RM+wtiUM6jTasnKy … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/512.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/512.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5ccbca47de0d3fb62169303ee76130aeda8fac10fc198745c92f8e451f8d4e6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/512.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5ccbca47de0d3fb62169303ee76130aeda8fac10fc198745c92f8e451f8d4e6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5ccbca47de0d3fb62169303ee76130aeda8fac10fc198745c92f8e451f8d4e6a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/512.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/512.js#L4-L5)

```diff
-   66742: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAABBCAYAAADc1PQOAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKdSURBVFiF7ZfNaxNBHIafXVarqVGIFmy0VpAghVD8aPAQip7sTUH8gBZtoLFCFdQ/QPTqqZfgoagoFUEsPfTcS7FKJf0iFCzkYKJtKiXm0JCVJko8xNnuppvsblRIoe9pd … [truncated]
+   67671: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACjSURBVDiNY2RgYGDoTTf8zwAFxTPPM6LzQ6IT4HwGBgaGNUsXMNo6uaGIHd63i5GJgYqAhYGBgUGC8xuKIDr/x/fvRBlGfZcRAlvWrWREFzu8bxeGGFGGYYsAbOqo780vX … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/513.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/513.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58b346f215f7b0cc02391866fc4087d72d2a1643c6bf6138890c26b348d981ea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/513.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58b346f215f7b0cc02391866fc4087d72d2a1643c6bf6138890c26b348d981eaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-58b346f215f7b0cc02391866fc4087d72d2a1643c6bf6138890c26b348d981ea) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/513.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/513.js#L4-L5)

```diff
-   66749: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGoAAABYCAYAAAAdk2IxAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAQ8SURBVHic7Zw9TBRBFMffmIPjw4QYG0tsrGgorNBaYwU2BmKjhhApT41REhNN0FiIncZCTYwRrY5GAzVQX4MNDZY0BDXycVCsxd0cu7O7t18zu/M2/191NzM7+/H2P/Pm7 … [truncated]
+   67680: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGQSURBVGiB7ZivT8QwFMffuCVLSI6/gF8GwykECf8BAocgQeERJBgwJzEo3HkUrigEfwXqMBggE2guIVmyMMR1yb2ya7e1SZvm+3Hd3tv23ndN229ClpxcbFRERGVZERGRm … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/514.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/514.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f68bf0e29e648442c7b7320379a57fd99d21920fbdab61b46652115cd150a647)

#### 1. `bundles/preprod.bloxd.io/chunks/js/514.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f68bf0e29e648442c7b7320379a57fd99d21920fbdab61b46652115cd150a647R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f68bf0e29e648442c7b7320379a57fd99d21920fbdab61b46652115cd150a647) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/514.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/514.js#L4-L5)

```diff
-   66755: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHlSURBVEiJxVU9SwNBEH0nZ9AgaCEIakgjosEzhZAgKieIhZVtwPYK/QsSUohY+QMs8gNsrSxUMKhIrrtE1pAu+AEBi4gSJQbXQmfdxI23QdEHV8zu3L6Zee/2wDyX12tVX … [truncated]
+   67684: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAFTbLAOjp+AAD4T0A0BkZ4rm59cYAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/515.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/515.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-92dcbce24a9a36d4ae8ddba2fd58af43ae9d3f37c4381593a8a643227dd0b848)

#### 1. `bundles/preprod.bloxd.io/chunks/js/515.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-92dcbce24a9a36d4ae8ddba2fd58af43ae9d3f37c4381593a8a643227dd0b848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-92dcbce24a9a36d4ae8ddba2fd58af43ae9d3f37c4381593a8a643227dd0b848) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/515.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/515.js#L4-L5)

```diff
-   66761: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY2zvnfBfTV2NAQAR2QMYLvTBQAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.78216,0.4149,0.514,0.78216,0.4149,0.514,0.782 … [truncated]
+   67693: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZYzzttfd/u0I8Ay8vC8M2gXwGADicBSzq4ZO6AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/516.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/516.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c7bf0a4a2c264f05335c75322bffe5523b4de6a5a00117a701ba36ae67b84c4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/516.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c7bf0a4a2c264f05335c75322bffe5523b4de6a5a00117a701ba36ae67b84c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c7bf0a4a2c264f05335c75322bffe5523b4de6a5a00117a701ba36ae67b84c4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/516.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/516.js#L4-L5)

```diff
-   66770: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAABCAYAAADjAO9DAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAsSURBVAiZASEA3v8Aipaa//9m////Zsz//2aZ//9mZv/Q3N7/o7G2//8z//+SuBjWIEp09QAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.14287,0.4 … [truncated]
+   67699: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY4wvV/jPwMDAsLDzAWNQlsx/BgYGBiYGLAAAv+IF21V42BkAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/517.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/517.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-acb3dfa00671ff022f13243e44fdd4b9eba1091345eadc63ba46ce54dc9b3fa8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/517.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-acb3dfa00671ff022f13243e44fdd4b9eba1091345eadc63ba46ce54dc9b3fa8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-acb3dfa00671ff022f13243e44fdd4b9eba1091345eadc63ba46ce54dc9b3fa8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/517.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/517.js#L4-L5)

```diff
-   66775: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEgSURBVFiF7Ze9CsIwFIVvpJP1rw4iguDmOwgdxKmbkw/p5NZJHATfwUERhCIO/tW66iARb1FjSavhcr8tPSXN7Tm3aQRoMh3710+62/PEL+bMJX2IqXAhpmH9ewEAAP5oi … [truncated]
+   67705: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHLSURBVHic7ZqxSsRAEIb/HItEA0rgsL/WRiyusdFKRBtBsPcd7K72OewFwUaRVFqnOHwCX0AIHpxcIZzFuSEkmxicxLnczNdcuGWyw5/J7mxmPDAzvD6cA8D77Kswdv80B … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/518.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/518.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3de0363d437533a7ab4b2d05f7feea70cd72146aaa4d876fda54f9af9cfbfb4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/518.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3de0363d437533a7ab4b2d05f7feea70cd72146aaa4d876fda54f9af9cfbfb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b3de0363d437533a7ab4b2d05f7feea70cd72146aaa4d876fda54f9af9cfbfb4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/518.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/518.js#L4-L5)

```diff
-   66780: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGoAAABZCAYAAADWz7GUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAASXSURBVHic7Z3NTtwwEMedqoBWC9w4cEJiT0hQQVv1Qh+Ah+ABeKQ+QB+iL7AXBBISSNADlXiFqlXVcqCH1ivv7NieiZ3Yk8xPQiSOHWc9G//t8cc2P3/9eTEjZjpZb0qXw … [truncated]
+   67714: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFcAAAACCAYAAAAti0AoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFQSURBVCiR7dDLK8MBAMDx70/z3H5e+22aCFnyDOfJPHLwPHAaB6UUWnHxiFx2mSlDThOZPJJkGVKSuKqVkCKh1ghhHlE25uro4OjzJ3yEsSl7QKNWk5megXPHxW/Mjrp59 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/519.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/519.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5f839f58d7980f25052573cbac203b933d7afd7f8652067b262ed7f7eeeecc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/519.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5f839f58d7980f25052573cbac203b933d7afd7f8652067b262ed7f7eeeecc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5f839f58d7980f25052573cbac203b933d7afd7f8652067b262ed7f7eeeecc2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/519.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/519.js#L4-L5)

```diff
-   66785: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH0AAAA+CAYAAAAGTBTnAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALrSURBVHic7Zu/b9NAFMefkZ0qDSgzKx2omEBIwEZXFkQXpnblP6j6N/Q/qDIzdQFlKCN0g0pVO6F0KEMk/gALaFUymIWzEsfune13P9z3/SxpUvvdRV9/3929u0T0n+zX9 … [truncated]
+   67717: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACiSURBVDiNY2RgYGCYVKj6nwEK8vpvM6LzM1uU4XwGBgaG6TV3GYOyZFDE1k17wsjEQEXAwsDAwCD8H9VMdP6P7/+IMoz6LiME5rfeZ0QXWzftCYYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/520.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/520.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ab97c8fbd19a8d95f3495e9ca0f7bd12f5f9f9c28e25b382872a0dee453e0fc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/520.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ab97c8fbd19a8d95f3495e9ca0f7bd12f5f9f9c28e25b382872a0dee453e0fc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ab97c8fbd19a8d95f3495e9ca0f7bd12f5f9f9c28e25b382872a0dee453e0fc0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/520.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/520.js#L4-L5)

```diff
-   66793: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAcCAYAAADRJblSAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVFiFY2SgEOw6cOo/utibdx+wqhUREiDKTFL0uzmYMRJlKA7ARInm4QBYqGVQo3wAgiNPWH39ww0o/Ft37xPU8+79ezhbTVmRRBdiB6MpgNoGSongl3/2Br+8kKAgX … [truncated]
+   67725: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGDSURBVGiB7ZgxTsNAEEX/WKN0uUEKKiouwDUiUdOnoqNLQUcFlXsqiki+BhegokKRb+Auitg0MVpBitj/24yQnxRtVkrGM/tnxqO19fNNAsHD3caWqwVloypriQ1//3hjb … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/521.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/521.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-445817699bb8332fd97970fdd9d1a429db54905b7e9b8877b045aaff7b241bff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/521.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-445817699bb8332fd97970fdd9d1a429db54905b7e9b8877b045aaff7b241bffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-445817699bb8332fd97970fdd9d1a429db54905b7e9b8877b045aaff7b241bff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/521.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/521.js#L4-L5)

```diff
-   66797: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAjSURBVAiZY1xaE/b/1fOPDBvu/GBgfsso0mCnLcwgy/aXAQCvUwrfF7ZSFwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765, … [truncated]
+   67731: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY/T0D/7PwMDAsH3jWkZbJ7f/DAwMDEwMWAAAvTcFyNvAMsUAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/522.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/522.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a0c0a59f55c105c93e00ddf5d0e7619957f731f75f08ba350af5a503c308add)

#### 1. `bundles/preprod.bloxd.io/chunks/js/522.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a0c0a59f55c105c93e00ddf5d0e7619957f731f75f08ba350af5a503c308addR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7a0c0a59f55c105c93e00ddf5d0e7619957f731f75f08ba350af5a503c308add) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/522.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/522.js#L4-L5)

```diff
-   66804: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEISURBVHic7dqxEsFAFIXhrMkM4tXUGr3WjFqpVir0GrXOcwkqqhhFiHU3zsb+X5nZ7N457hB34jKj7WJ8s9x/vlxN5883R2e5v2c6/Q/koTYaFYXX+lNZhjrahA4IvWHTJ … [truncated]
+   67738: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZgxTsNAEEX/WCNX5CzAAdKkiERFwT0okDgFEgX3oEAUkSzhxgcAzuJUbpYmRitIYft/hxHyk6LNSsl4Zv/MeLR2e3efQPD0+GDrzZay0dSVxIa/f3wyNmQ0d … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/523.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/523.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-834d13ee4158c3200429d1798343c679dc10e601ec7bd8e22b3807e36ef12176)

#### 1. `bundles/preprod.bloxd.io/chunks/js/523.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-834d13ee4158c3200429d1798343c679dc10e601ec7bd8e22b3807e36ef12176R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-834d13ee4158c3200429d1798343c679dc10e601ec7bd8e22b3807e36ef12176) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/523.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/523.js#L4-L5)

```diff
-   66811: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY1haE/afgYHhf3+y+38AI10Frpw87BMAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1499,0.03497,-0.0358,0.1499,0.03497,-0.03 … [truncated]
+   67747: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAxCAYAAAChzEtEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH4SURBVGiB7Zg/S8NAGMafSAYtiJRrqkJWJ510ci3oVB0K7VLpVugo/QT9BMVRcBAEFwUHcXJwdXPSQQQnh9o2FBG61kEupPmf3OV6B/lN13C9vHn63HtPqj0+f8zAwOH+l … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/524.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/524.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea45e87b3b8d4295b9e7874f49d29df4fb4ee7f820a572687f44bc4c63d44861)

#### 1. `bundles/preprod.bloxd.io/chunks/js/524.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea45e87b3b8d4295b9e7874f49d29df4fb4ee7f820a572687f44bc4c63d44861R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea45e87b3b8d4295b9e7874f49d29df4fb4ee7f820a572687f44bc4c63d44861) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/524.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/524.js#L4-L5)

```diff
-   66813: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY6zxs/p/+CMrQ5qtOAMAI8kEeJBQSNgAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   67749: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAxCAYAAAChzEtEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH7SURBVGiB7Zg/SMNAGMVfJIMWREqaqpBJcNJJJweXgk4VpNAuhU4WOndy7OjUWXATXBTEwcnB1UFw0kGETh1q21BE6FoHuZDmf3J36R3kN13D9fLl9d13L1WeXr5moOD4Y … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/525.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/525.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-953950899744392087e2ac777c846b8b1798a362d7aa25b837a235d782f4b3f6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/525.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-953950899744392087e2ac777c846b8b1798a362d7aa25b837a235d782f4b3f6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-953950899744392087e2ac777c846b8b1798a362d7aa25b837a235d782f4b3f6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/525.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/525.js#L4-L5)

```diff
-   66822: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAABCAYAAAAMwoR9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAnSURBVAiZYzzz3/j/bcazDKpn/jMwMJyFY5Hmlww/Tp5k+NL4nAEAIoUPZQQlTuoAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.14287,0.46787,0.2 … [truncated]
+   67751: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAABBCAYAAADc1PQOAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKdSURBVFiF7ZfNaxNBHIafXVarqVGIFmy0VpAghVD8aPAQip7sTUH8gBZtoLFCFdQ/QPTqqZfgoagoFUEsPfTcS7FKJf0iFCzkYKJtKiXm0JCVJko8xNnuppvsblRIoe9pd … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/526.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/526.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2134aa6ae4df528c9eb989b76217d4dd15e9d676ff227a24366ee3f4ffaf5e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/526.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2134aa6ae4df528c9eb989b76217d4dd15e9d676ff227a24366ee3f4ffaf5e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d2134aa6ae4df528c9eb989b76217d4dd15e9d676ff227a24366ee3f4ffaf5e9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/526.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/526.js#L4-L5)

```diff
-   66828: pp => {
-     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAxCAYAAABZLLCzAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFrSURBVFiFY9x1/PZ/BgqAm6UqIzXMmDF7FYoZGalhjEyUGEprwAJj/PzyiYGBgYHhx+ePeDVw8PIzMDAwMLDz8MHFXty7ycDAwMDw7ds3kizn4uLCKz80Qo5QiKGrQw45Q … [truncated]
+   67760: DD => {
+     DD.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGoAAABYCAYAAAAdk2IxAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAQ8SURBVHic7Zw9TBRBFMffmIPjw4QYG0tsrGgorNBaYwU2BmKjhhApT41REhNN0FiIncZCTYwRrY5GAzVQX4MNDZY0BDXycVCsxd0cu7O7t18zu/M2/191NzM7+/H2P/Pm7 … [truncated]
```
