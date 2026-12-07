# Changed — Bundle Modifications Report (Part 026 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `26 / 82` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/690.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/690.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421)

#### 9. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L34-L37)

```diff
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "fogVertex",
+       Hb = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 10. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L43)

```diff
-   57199: (ss, Cs, ts) => {
+   57576: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L45)

```diff
-       c: () => Ps
+       e: () => Sb
```

#### 12. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L47-L50)

```diff
-     var ks = ts(43442);
-     const os = "bonesVertex",
-       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "fogVertexDeclaration",
+       Hb = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 13. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L56)

```diff
-   57230: (ss, Cs, ts) => {
+   57596: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L58)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 15. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L60-L63)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "logDepthDeclaration",
+       Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 16. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L69)

```diff
-   57146: (ss, Cs, ts) => {
+   57676: (bb, Lb, Qb) => {
```

#### 17. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L71)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 18. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L73-L76)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "logDepthVertex",
+       Hb = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 19. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L82-L84)

```diff
-   57235: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   68117: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       skyVertexShader: () => Xb
```

#### 20. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L86-L375` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L86-L97) · [Before (L86-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L86-L375)

```diff
-     var ks = ts(43442);
-     const os = "fogVertex",
-       Es = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57148: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
- ... (274 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57596),
+       Hb = Qb(57573),
+       Sb = Qb(57576),
+       rb = Qb(57650),
+       fb = Qb(57676),
+       mb = Qb(57658);
+     const Ab = "skyVertexShader",
+       Fb = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     Yb.e.ShadersStore[Ab] || (Yb.e.ShadersStore[Ab] = Fb);
+     const wb = [Vb.c, Hb.d, Sb.e, rb.c, fb.d, mb.c];
+     for (const Gb of wb) Yb.e.IncludesShadersStore[Gb.name] || (Yb.e.IncludesShadersStore[Gb.name] = Gb.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/691.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/691.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069)

#### 1. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L4-L43` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L4) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L4-L43)

```diff
-   57353: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57340: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
- ... (24 more removed lines; see GitHub link above)
+   57788: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L47-L50` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L8-L11) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L47-L50)

```diff
-     var ks = ts(43442);
-     const os = "depthPrePass",
-       Es = "#ifdef DEPTHPREPASS\n#if !defined(PREPASS) && !defined(ORDER_INDEPENDENT_TRANSPARENCY)\nfragmentOutputs.color= vec4f(0.,0.,0.,1.0);\n#endif\n#ifndef DEPTHPREPASS_SKIP_EARLY_RETURN\nreturn fragmentOutputs;\n#endif\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bumpFragment",
+       Hb = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 3. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L56-L95` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L17) · [Before (L56-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L56-L95)

```diff
-   57394: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogFragment",
-       Es = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57349: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
- ... (24 more removed lines; see GitHub link above)
+   57763: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L99-L115` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L21-L25) · [Before (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L99-L115)

```diff
-     var ks = ts(43442);
-     const os = "imageProcessingFunctions",
-       Es = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57277: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "lightUboDeclaration",
-       Es = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     Qb(57741);
+     const Vb = "bumpFragmentFunctions",
+       Hb = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 5. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L121` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L31) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L121)

```diff
-   57166: (ss, Cs, ts) => {
+   57760: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L125-L128` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L35-L38) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L125-L128)

```diff
-     var ks = ts(43442);
-     const os = "logDepthDeclaration",
-       Es = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bumpFragmentMainFunctions",
+       Hb = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L134` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L44) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L134)

```diff
-   57388: (ss, Cs, ts) => {
+   57726: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L138-L259` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L48-L51) · [Before (L138-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L138-L259)

```diff
-     var ks = ts(43442);
-     const os = "logDepthFragment",
-       Es = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57284: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "ltcHelperFunctions",
-       Es = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
- ... (106 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "clusteredLightingFunctions",
+       Hb = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 9. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L265` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L57) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L265)

```diff
-   57301: (ss, Cs, ts) => {
+   57797: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L267` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L59) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L267)

```diff
-       d: () => Ps
+       e: () => Sb
```

#### 11. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L269-L272` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L61-L64) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L269-L272)

```diff
-     var ks = ts(43442);
-     const os = "samplerFragmentDeclaration",
-       Es = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "decalFragment",
+       Hb = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 12. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L278` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L70) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L278)

```diff
-   57295: (ss, Cs, ts) => {
+   57808: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L282-L298` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/691.js#L74-L77) · [Before (L282-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/691.js#L282-L298)

```diff
-     var ks = ts(43442);
-     const os = "shadowsFragmentFunctions",
-       Es = "#ifdef SHADOWS\n#ifndef SHADOWFLOAT\nfn unpack(color: vec4f)->f32\n{const bit_shift: vec4f= vec4f(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}\n#endif\nfn computeFallOff(value: f32,clipSpace: vec2f,frustumEdgeFalloff: f32)->f3 … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57327: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "textureRepetitionFunctions",
-       Es = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "lightFragment",
+       Hb = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/692.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/692.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff)

#### 1. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L4)

```diff
-   57353: (ss, Cs, ts) => {
+   57779: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L8)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 3. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L10-L11)

```diff
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L17)

```diff
-   57340: (ss, Cs, ts) => {
+   57767: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L21)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 7. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L23-L24)

```diff
-       Es = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 8. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L30)

```diff
-   57394: (ss, Cs, ts) => {
+   57819: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L32)

```diff
-       c: () => Ps
+       d: () => Sb
```

#### 10. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L34)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 11. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L36-L37)

```diff
-       Es = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+       Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 12. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L43)

```diff
-   57349: (ss, Cs, ts) => {
+   57772: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L45)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 14. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L47)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 15. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L49-L50)

```diff
-       Es = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 16. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L56-L58)

```diff
-   57115: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   58164: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       colorPixelShader: () => Fb
```

#### 17. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L60-L189` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/692.js#L60-L69) · [Before (L60-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/692.js#L60-L189)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57319: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "imageProcessingDeclaration",
-       Es = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
- ... (114 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57767),
+       Hb = Qb(57772),
+       Sb = Qb(57779),
+       rb = Qb(57819);
+     const fb = "colorPixelShader",
+       mb = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     Yb.e.ShadersStore[fb] || (Yb.e.ShadersStore[fb] = mb);
+     const Ab = [Vb.d, Hb.b, Sb.b, rb.d];
+     for (const wb of Ab) Yb.e.IncludesShadersStore[wb.name] || (Yb.e.IncludesShadersStore[wb.name] = wb.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/693.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/693.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c)

#### 1. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L4)

```diff
-   57353: (ss, Cs, ts) => {
+   57966: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L6)

```diff
-       b: () => Ps
+       e: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "bumpVertex",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L17)

```diff
-   57340: (ss, Cs, ts) => {
+   57882: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "bumpVertexDeclaration",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
```

#### 7. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L30)

```diff
-   57394: (ss, Cs, ts) => {
+   57843: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L32)

```diff
-       c: () => Ps
+       b: () => Sb
```

#### 9. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L34-L36` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L34-L37) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L34-L36)

```diff
-     var ks = ts(43442);
-     const os = "fogFragment",
-       Es = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     var Yb = Qb(44028);
+     Qb(57834), Qb(57838);
+     const Vb = "defaultUboDeclaration",
+       Hb = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L43)

```diff
-   57349: (ss, Cs, ts) => {
+   57849: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L45` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L45)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 12. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L47-L60` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L48) · [Before (L47-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L47-L60)

```diff
-     var ks = ts(43442);
-     const os = "fogFragmentDeclaration",
-       Es = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57115: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 13. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L69` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L57) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L69)

```diff
-   57166: (ss, Cs, ts) => {
+   57834: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L71` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L59) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L71)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 15. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L73-L75` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L61-L63) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L73-L75)

```diff
-     var ks = ts(43442);
-     const os = "logDepthDeclaration",
-       Es = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "sceneUboDeclaration",
+       Hb = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
```

#### 16. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L82-L84` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L70-L72) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L82-L84)

```diff
-   57388: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   57826: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       defaultVertexShaderWGSL: () => Wb
```

#### 17. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L86-L88` → after: `L74-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L74-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L74-L90) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L86-L88)

```diff
-     var ks = ts(43442);
-     const os = "logDepthFragment",
-       Es = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     var Yb = Qb(44028),
+       Vb = Qb(57834),
+       Hb = Qb(57838),
+       Sb = Qb(57843),
+       rb = Qb(57845),
+       fb = Qb(57849),
+       mb = Qb(57852),
+       Ab = Qb(57857),
+       Fb = Qb(57863),
+       wb = Qb(57866),
+       Xb = Qb(57874),
+       Gb = Qb(57878),
+       Tb = Qb(57882),
+       kb = Qb(57888),
+       ib = Qb(57896);
+     const ab = "lightVxFragmentDeclaration",
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L93-L115` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L95-L117) · [Before (L93-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L93-L115)

```diff
-     }
-   },
-   67247: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       skyPixelShaderWGSL: () => Ms
-     });
-     var ks = ts(43442),
-       os = ts(57340),
-       Es = ts(57166),
-       Ps = ts(57349),
-       Os = ts(57115),
-       zs = ts(57353),
-       hs = ts(57388),
-       ps = ts(57394);
-     const xs = "imageProcessingCompatibility",
-       Ds = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
- ... (7 more removed lines; see GitHub link above)
+     };
+     var sb = Qb(57898),
+       xb = Qb(57901),
+       zb = Qb(57906),
+       Pb = Qb(57911),
+       gb = Qb(57914),
+       Jb = Qb(57918),
+       eb = Qb(57926),
+       Kb = Qb(57930),
+       pb = Qb(57933),
+       Mb = Qb(57940),
+       ob = Qb(57947),
+       jb = Qb(57950),
+       Ib = Qb(57956),
+       Eb = Qb(57963),
+       Ob = Qb(57966),
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L117` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/693.js#L119) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/693.js#L117)

```diff
-     const Ts = [os.b, Es.e, Ps.e, Os.d, zs.b, hs.c, ps.c, qs];
+     const yb = [Vb.d, Hb.d, Sb.b, rb.b, fb.b, mb.d, Ab.d, Fb.e, wb.d, Xb.d, Gb.d, Tb.d, kb.c, ib.b, Nb, sb.c, xb.e, zb.b, Pb.d, gb.e, Jb.b, eb.d, Kb.e, pb.b, Mb.c, ob.e, jb.b, Ib.c, Eb.c, Ob.e, Bb.b, hb.d, tb.e, Cb.e, qb.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/694.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/694.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13)

#### 1. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L4)

```diff
-   57115: (ss, Cs, ts) => {
+   57863: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L6)

```diff
-       d: () => Ps
+       e: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L17` → after: `L17-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L17-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L17-L56) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L17)

```diff
-   67302: (ss, Cs, ts) => {
+   57933: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "instancesVertex",
+       Hb = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57838: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L19` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L58) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => zs
+       greasedLineVertexShaderWGSL: () => Fb
```

#### 6. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L21-L24` → after: `L60-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L60-L66) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L21-L24)

```diff
-     var ks = ts(43442),
-       os = ts(57115);
-     const Es = "rgbdDecodePixelShader",
-       Ps = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     var Yb = Qb(44028),
+       Vb = Qb(57863),
+       Hb = Qb(57834),
+       Sb = Qb(57838),
+       rb = Qb(57933);
+     const fb = "greasedLineVertexShader",
+       mb = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L26` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/694.js#L68) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/694.js#L26)

```diff
-     const Os = [os.d];
+     const Ab = [Vb.e, Hb.d, Sb.d, rb.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/695.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/695.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f)

#### 1. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L4)

```diff
-   57115: (ss, Cs, ts) => {
+   57843: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L6)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L8` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L8-L22) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L8)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
+     Qb(57834), Qb(57838);
+     const Vb = "defaultUboDeclaration",
+       Hb = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57849: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
```

#### 4. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L17` → after: `L31-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L31-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L31-L44) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L17)

```diff
-   67319: (ss, Cs, ts) => {
+   57834: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "sceneUboDeclaration",
+       Hb = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58003: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L19` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L46) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => zs
+       defaultPixelShaderWGSL: () => Rb
```

#### 6. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L21-L24` → after: `L48-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L48-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L48-L109) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L21-L24)

```diff
-     var ks = ts(43442),
-       os = ts(57115);
-     const Es = "rgbdEncodePixelShader",
-       Ps = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     var Yb = Qb(44028),
+       Vb = Qb(57834),
+       Hb = Qb(57838),
+       Sb = Qb(57843),
+       rb = Qb(58011),
+       fb = Qb(58016),
+       mb = Qb(58020),
+       Ab = Qb(57874),
+       Fb = Qb(57849),
+       wb = Qb(58023),
+       Xb = Qb(58030),
+       Gb = Qb(58034);
+     const Tb = "clusteredLightingCompute",
+       kb = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nviewDirectionW: vec3f,\nvNormal: vec3f,\nlightData: vec4f,\nsliceRange: vec2u,\nglossiness: f32\n)->lightingInfo {var re … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Tb] || (Yb.e.IncludesShadersStoreWGSL[Tb] = kb);
+     const ib = {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L26` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/695.js#L111) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/695.js#L26)

```diff
-     const Os = [os.d];
+     const vb = [Vb.d, Hb.d, Sb.b, rb.c, fb.b, mb.c, Ab.d, Fb.b, wb.c, Xb.b, Gb.e, ib, Nb, sb.b, xb.d, gb, Jb.b, eb.c, Kb.b, pb.d, Mb.d, ob.e, jb.b, Ib.d, Eb.b, Ob.b, Bb.b, hb.d, qb, ub.c, cb.c, yb.e, Wb.d, Db.d, Ub.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/696.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/696.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e)

#### 1. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L4)

```diff
-   57202: (ss, Cs, ts) => {
+   57849: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L6)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L17)

```diff
-   57126: (ss, Cs, ts) => {
+   68410: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L19)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "pbrBRDFFunctions",
+       Hb = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L30-L95` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L30) · [Before (L30-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L30-L95)

```diff
-   57121: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57199: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
- ... (50 more removed lines; see GitHub link above)
+   57834: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/696.js` (Changed code · before: `L99-L101` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7b0b40260ea1a8f55d7ce3db63e7db8af692b2b78bcbb5fe6b6650be6a35e94e) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/696.js#L34-L36) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/696.js#L99-L101)

```diff
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "sceneUboDeclaration",
+       Hb = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/697.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/697.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64)

#### 1. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L4-L8` → after: `L4-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L4-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/697.js#L4-L60) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/697.js#L4-L8)

```diff
-   57225: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
+   57947: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57857: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (41 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L17-L34` → after: `L69-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L69-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/697.js#L69-L99) · [Before (L17-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/697.js#L17-L34)

```diff
-   57141: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bumpVertexDeclaration",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67525: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
- ... (2 more removed lines; see GitHub link above)
+   57975: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57888: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L43-L57` → after: `L108-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L108-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/697.js#L108-L199) · [Before (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/697.js#L43-L57)

```diff
-   67509: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     ts(57095), ts(57097);
-     const os = "pbrUboDeclaration",
-       Es = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67506: (ss, Cs, ts) => {
+   57863: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57933: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (76 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L59-L99` → after: `L201-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L201-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/697.js#L201-L220) · [Before (L59-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/697.js#L59-L99)

```diff
-       pbrVertexShaderWGSL: () => Qs
-     });
-     var ks = ts(43442),
-       os = ts(57095),
-       Es = ts(57097),
-       Ps = ts(67509),
-       Os = ts(57107),
-       zs = ts(57137),
-       hs = ts(57115),
-       ps = ts(67516),
-       xs = ts(57121),
-       Ds = ts(57126),
-       qs = ts(57131),
-       fs = ts(57133),
-       Hs = ts(57139),
-       Ts = ts(67525),
- ... (25 more removed lines; see GitHub link above)
+       geometryVertexShaderWGSL: () => xb
+     });
+     var Yb = Qb(44028),
+       Vb = Qb(57852),
+       Hb = Qb(57857),
+       Sb = Qb(57901),
+       rb = Qb(57906),
+       fb = Qb(57863),
+       mb = Qb(57834),
+       Ab = Qb(57888),
+       Fb = Qb(68418),
+       wb = Qb(57926),
+       Xb = Qb(57930),
+       Gb = Qb(57933),
+       Tb = Qb(57940),
+       kb = Qb(57947),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/697.js` (Changed code · before: `L101` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-95737ea1a8b0773a0d3b9d503ec590ab0dc03d36486a1af23d067f9a1a2f2c64) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/697.js#L222) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/697.js#L101)

```diff
-     const Zs = [os.c, Es.d, Ps.e, Os.b, zs.c, hs.d, ps.d, xs.b, Ds.b, qs.b, fs.e, Hs.c, Ts.d, Ms.e, ws.e, Xs.d, As.b, Ss.b, us.c, ns.e, vs.e, ls.b, Vs.b, Gs.e, as.b, Fs.c, Bs.d, bs.e, cs.e, Ks.e, Rs.b, Ls.b, gs.e, Us.b, ys.b, Ws.b];
+     const sb = [Vb.d, Hb.d, Sb.e, rb.b, fb.e, mb.d, Ab.c, Fb.e, wb.d, Xb.e, Gb.b, Tb.c, kb.e, ib.b, ab.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/698.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/698.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2)

#### 1. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L4)

```diff
-   57230: (ss, Cs, ts) => {
+   57947: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57857: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L8` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L8)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 3. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L17` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L69) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L17)

```diff
-   57146: (ss, Cs, ts) => {
+   57888: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L19` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L71) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L19)

```diff
-       e: () => Ps
+       c: () => Sb
```

#### 5. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L21` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L73) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L21)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 6. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L30` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L82) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L30)

```diff
-   57235: (ss, Cs, ts) => {
+   57982: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L32` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L84) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L32)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 8. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L34` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L86) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L34)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 9. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L43` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L95) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L43)

```diff
-   57148: (ss, Cs, ts) => {
+   57896: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L45` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L97) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L45)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 11. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L47` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L99) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L47)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 12. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L56` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L108) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L56)

```diff
-   57166: (ss, Cs, ts) => {
+   57863: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L60` → after: `L112-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L112-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L112-L151) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L60)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57933: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "instancesVertex",
+       Hb = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L69` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L160) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L69)

```diff
-   57248: (ss, Cs, ts) => {
+   57998: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L71` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L162) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L71)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 16. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L73` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L164) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L73)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 17. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L82-L84` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L173-L175) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L82-L84)

```diff
-   67211: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       particlesVertexShaderWGSL: () => qs
+   57874: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
```

#### 18. `bundles/bloxd.io/chunks/js/698.js` (Changed code · before: `L86-L97` → after: `L177-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2e2c8119aadd402a99556f6b5aa27367f27fbde37e0084a1fcca560cc1bcaaa2) · [After (L177-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/698.js#L177-L375) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/698.js#L86-L97)

```diff
-     var ks = ts(43442),
-       os = ts(57146),
-       Es = ts(57148),
-       Ps = ts(57166),
-       Os = ts(57230),
-       zs = ts(57235),
-       hs = ts(57248);
-     const ps = "particlesVertexShader",
-       xs = "attribute position: vec3f;attribute color: vec4f;attribute angle: f32;attribute size: vec2f;\n#ifdef ANIMATESHEET\nattribute cellIndex: f32;\n#endif\n#ifndef BILLBOARD\nattribute direction: vec3f;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute direction: vec3f;\n#endif … [truncated]
-     ks.e.ShadersStoreWGSL[ps] || (ks.e.ShadersStoreWGSL[ps] = xs);
-     const Ds = [os.e, Es.d, Ps.e, Os.b, zs.e, hs.b];
-     for (const fs of Ds) ks.e.IncludesShadersStoreWGSL[fs.name] || (ks.e.IncludesShadersStoreWGSL[fs.name] = fs.shader);
+     var Yb = Qb(44028);
+     const Vb = "mainUVVaryingDeclaration",
+       Hb = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57838: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "meshUboDeclaration",
+       Hb = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+ ... (183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/699.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/699.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6)

#### 1. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L4)

```diff
-   57230: (ss, Cs, ts) => {
+   58088: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L17)

```diff
-   57146: (ss, Cs, ts) => {
+   58081: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L19)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 5. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L30)

```diff
-   57235: (ss, Cs, ts) => {
+   58034: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L34-L36` → after: `L34-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L34-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L34-L49) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L34-L36)

```diff
-     var ks = ts(43442);
-     const os = "fogVertex",
-       Es = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "clusteredLightingFunctions",
+       Hb = "struct ClusteredLight {vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\nvLightDirection: vec4f,\nvLightFalloff: vec4f,}\nfn getClusteredLight(lightDataTexture: texture_2d<f32>,index: u32)->ClusteredLight {return ClusteredLight(\ntextureLoad(lightData … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58106: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "depthPrePass",
+       Hb = "#ifdef DEPTHPREPASS\n#if !defined(PREPASS) && !defined(ORDER_INDEPENDENT_TRANSPARENCY)\nfragmentOutputs.color= vec4f(0.,0.,0.,1.0);\n#endif\n#ifndef DEPTHPREPASS_SKIP_EARLY_RETURN\nreturn fragmentOutputs;\n#endif\n#endif\n";
```

#### 8. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L43` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L56) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L43)

```diff
-   57148: (ss, Cs, ts) => {
+   58122: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L47-L49` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L60-L62) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L47-L49)

```diff
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "fogFragment",
+       Hb = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
```

#### 10. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L56` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L69) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L56)

```diff
-   57166: (ss, Cs, ts) => {
+   58085: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L58` → after: `L71-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L71-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L71-L110) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L58)

```diff
-       e: () => Ps
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "fogFragmentDeclaration",
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58054: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L60` → after: `L112-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L112-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L112-L125) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L60)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
+     const Vb = "lightUboDeclaration",
+       Hb = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57911: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
```

#### 13. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L69` → after: `L134-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L134-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L134-L225) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L69)

```diff
-   57248: (ss, Cs, ts) => {
+   58117: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "logDepthFragment",
+       Hb = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58030: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (76 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L73-L75` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L229-L231) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L73-L75)

```diff
-     var ks = ts(43442);
-     const os = "logDepthVertex",
-       Es = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "oitFragment",
+       Hb = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nvar fragDepth: f32=fragmentInputs.position.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nvar halfFloat: u32=pack2x16float( vec2f(fragDepth));var full: vec2f=unpack2x16float(halfFloat);fragDepth=full.x;\n#endif\nvar fragCoord … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L82-L84` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L238-L240) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L82-L84)

```diff
-   67243: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       skyVertexShaderWGSL: () => qs
+   58016: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
```

#### 16. `bundles/bloxd.io/chunks/js/699.js` (Changed code · before: `L86-L97` → after: `L242-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82b9945c5fcdc9bfa9b9047165fa6b7309340e642b8e01a69509ed942f6364f6) · [After (L242-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/699.js#L242-L298) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/699.js#L86-L97)

```diff
-     var ks = ts(43442),
-       os = ts(57166),
-       Es = ts(57146),
-       Ps = ts(57148),
-       Os = ts(57230),
-       zs = ts(57248),
-       hs = ts(57235);
-     const ps = "skyVertexShader",
-       xs = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
-     ks.e.ShadersStoreWGSL[ps] || (ks.e.ShadersStoreWGSL[ps] = xs);
-     const Ds = [os.e, Es.e, Ps.d, Os.b, zs.b, hs.e];
-     for (const fs of Ds) ks.e.IncludesShadersStoreWGSL[fs.name] || (ks.e.IncludesShadersStoreWGSL[fs.name] = fs.shader);
+     var Yb = Qb(44028);
+     Qb(58011);
+     const Vb = "prePassDeclaration",
+       Hb = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58045: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "reflectionFunction",
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/700.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/700.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395)

#### 1. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L4)

```diff
-   57357: (ss, Cs, ts) => {
+   58088: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L6)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragment",
-       Es = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L17)

```diff
-   57338: (ss, Cs, ts) => {
+   58081: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L21-L24` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L21-L23) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L21-L24)

```diff
-     var ks = ts(43442);
-     ts(57301);
-     const os = "bumpFragmentFunctions",
-       Es = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L31)

```diff
-   57333: (ss, Cs, ts) => {
+   58122: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L33)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 8. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L35-L37` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L34-L36) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L35-L37)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragmentMainFunctions",
-       Es = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragment",
+       Hb = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
```

#### 9. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L44)

```diff
-   57353: (ss, Cs, ts) => {
+   58085: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L48-L50` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L47-L49) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L48-L50)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragmentDeclaration",
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L57)

```diff
-   57340: (ss, Cs, ts) => {
+   57849: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L61-L63` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L60-L62) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L61-L63)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L70` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L69) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L70)

```diff
-   57254: (ss, Cs, ts) => {
+   58054: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L74-L76` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L73-L75) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L74-L76)

```diff
-     var ks = ts(43442);
-     const os = "objectIdFunctions",
-       Es = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "imageProcessingDeclaration",
+       Hb = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L83` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L82) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L83)

```diff
-   67680: (ss, Cs, ts) => {
+   58060: (bb, Lb, Qb) => {
```

#### 16. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L85` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L84) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L85)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 17. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L87-L89` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L86-L88) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L87-L89)

```diff
-     var ks = ts(43442);
-     const os = "openpbrDielectricReflectance",
-       Es = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "imageProcessingFunctions",
+       Hb = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L96` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L95) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L96)

```diff
-   67687: (ss, Cs, ts) => {
+   57911: (bb, Lb, Qb) => {
```

#### 19. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L100-L102` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L99-L101) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L100-L102)

```diff
-     var ks = ts(43442);
-     const os = "openpbrGeometryInfo",
-       Es = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "logDepthDeclaration",
+       Hb = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
```

#### 20. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L109` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L108) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L109)

```diff
-   67689: (ss, Cs, ts) => {
+   58117: (bb, Lb, Qb) => {
```

#### 21. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L113-L115` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L112-L114) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L113-L115)

```diff
-     var ks = ts(43442);
-     const os = "openpbrIblFunctions",
-       Es = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "logDepthFragment",
+       Hb = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 22. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L122` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L121) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L122)

```diff
-   67699: (ss, Cs, ts) => {
+   58131: (bb, Lb, Qb) => {
```

#### 23. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L126-L154` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L125-L127) · [Before (L126-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L126-L154)

```diff
-     var ks = ts(43442);
-     const os = "openpbrSubsurfaceLayerData",
-       Es = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67697: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrTransmissionLayerData",
-       Es = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
- ... (13 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "meshBlendTagFragmentOutput",
+       Hb = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
```

#### 24. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L161` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L134) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L161)

```diff
-   67598: (ss, Cs, ts) => {
+   58011: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L165-L167` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L138-L140) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L165-L167)

```diff
-     var ks = ts(43442);
-     const os = "pbrIBLFunctions",
-       Es = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfn getLodFromAlphaG(cubeMapDimensionPixels: f32,microsurfaceAverageSlope: f32)->f32 {var microsurfaceAverageSlopeTexels: f32=cubeMapDimensionPixels*microsurfaceAverageSlope;var lod: f32=log2(microsurfaceAverageSlopeTe … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "objectIdFunctions",
+       Hb = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L174` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L147) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L174)

```diff
-   57310: (ss, Cs, ts) => {
+   58016: (bb, Lb, Qb) => {
```

#### 27. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L176` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L149) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L176)

```diff
-       c: () => Ps
+       b: () => Sb
```

#### 28. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L178-L180` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L151-L154) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L178-L180)

```diff
-     var ks = ts(43442);
-     const os = "reflectionFunction",
-       Es = "fn computeFixedEquirectangularCoords(worldPos: vec4f,worldNormal: vec3f,direction: vec3f)->vec3f\n{var lon: f32=atan2(direction.z,direction.x);var lat: f32=acos(direction.y);var sphereCoords: vec2f= vec2f(lon,lat)*RECIPROCAL_PI2*2.0;var s: f32=sphereCoords.x*0.5+0.5;v … [truncated]
+     var Yb = Qb(44028);
+     Qb(58011);
+     const Vb = "prePassDeclaration",
+       Hb = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L187-L193` → after: `L161-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L161-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L161-L179) · [Before (L187-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L187-L193)

```diff
-   57301: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "samplerFragmentDeclaration",
-       Es = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+   68105: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       particlesPixelShaderWGSL: () => xb
+     });
+     var Yb = Qb(44028),
+       Vb = Qb(58011),
+       Hb = Qb(58016),
+       Sb = Qb(58081),
+       rb = Qb(58054),
+       fb = Qb(57911),
+       mb = Qb(57849),
+       Ab = Qb(58060),
+       Fb = Qb(58085),
+       wb = Qb(58088),
+       Xb = Qb(58117),
+       Gb = Qb(58122),
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L196-L224` → after: `L182-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L182-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L182-L186) · [Before (L196-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L196-L224)

```diff
-       name: os,
-       shader: Es
-     }
-   },
-   67710: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       geometryPixelShaderWGSL: () => ls
-     });
-     var ks = ts(43442),
-       os = ts(57254),
-       Es = ts(57340),
-       Ps = ts(57333),
-       Os = ts(57301),
-       zs = ts(57338),
-       hs = ts(57115),
-       ps = ts(67545),
- ... (13 more removed lines; see GitHub link above)
+         name: kb,
+         shader: ib
+       },
+       lb = "particlesPixelShader",
+       Nb = "varying vUV: vec2f;varying vColor: vec4f;uniform textureMask: vec4f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;\n#ifdef PREPASS\nuniform geometryZeroAlphaDiscard: f32;\n#ifdef PREPASS_POSITION\nvarying vGeometryPositionW: vec3f;\n#endif\n#i … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/700.js` (Changed code · before: `L226` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538481869bc52c5221d7e43c33d8db6d6b9f3725ae62736f900544124b0b395) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/700.js#L188) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/700.js#L226)

```diff
-     const vs = [os.c, Es.b, Ps.e, Os.d, zs.b, hs.d, ps.c, xs.c, Ds.d, qs.e, fs.c, Hs.c, Ts.d, Ms.e, ws.b, Xs.e, As.d, Ss.b];
+     const sb = [Vb.c, Hb.b, Sb.b, rb.c, fb.d, mb.b, Ab.b, Fb.b, wb.b, Xb.e, Gb.d, Tb.d, ab];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/701.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/701.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e)

#### 1. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L4)

```diff
-   57357: (ss, Cs, ts) => {
+   58088: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L6)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragment",
-       Es = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L17)

```diff
-   57338: (ss, Cs, ts) => {
+   58081: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L21-L24` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L21-L23) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L21-L24)

```diff
-     var ks = ts(43442);
-     ts(57301);
-     const os = "bumpFragmentFunctions",
-       Es = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L31)

```diff
-   57333: (ss, Cs, ts) => {
+   58122: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L33)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 8. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L35-L37` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L34-L36) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L35-L37)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragmentMainFunctions",
-       Es = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragment",
+       Hb = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
```

#### 9. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L44)

```diff
-   57366: (ss, Cs, ts) => {
+   58085: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L46)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 11. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L48-L50` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L47-L49) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L48-L50)

```diff
-     var ks = ts(43442);
-     const os = "decalFragment",
-       Es = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragmentDeclaration",
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L57)

```diff
-   57384: (ss, Cs, ts) => {
+   57849: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L59)

```diff
-       c: () => Ps
+       b: () => Sb
```

#### 14. `bundles/bloxd.io/chunks/js/701.js` (Changed code · before: `L61-L63` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e5312c46d1ed72038997264c83cbfc97d1d1625aff02828564fee45e2fb9438e) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/701.js#L60-L62) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/701.js#L61-L63)

```diff
-     var ks = ts(43442);
-     const os = "lightFragment",
-       Es = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/702.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/702.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525)

#### 1. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/702.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/702.js#L4)

```diff
-   57353: (ss, Cs, ts) => {
+   57849: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/702.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/702.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/702.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/702.js#L17-L19)

```diff
-   57340: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
+   68174: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       rgbdDecodePixelShaderWGSL: () => fb
```

#### 4. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L21-L66` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/702.js#L21-L24) · [Before (L21-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/702.js#L21-L66)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57394: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogFragment",
-       Es = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (30 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57849);
+     const Hb = "rgbdDecodePixelShader",
+       Sb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/702.js` (Changed code · before: `L68` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5396bbe3df6143ec49cf6ea575bfa6c15b2381fa2712ce805feb77e501307525) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/702.js#L26) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/702.js#L68)

```diff
-     const ps = [os.b, Es.e, Ps.b, Os.c];
+     const rb = [Vb.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/703.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/703.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8)

#### 1. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/703.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/703.js#L4-L6)

```diff
-   57418: (ss, Cs, ts) => {
-     function ks(ss) {
-       return Math.floor(ss / 8)
+   57849: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

#### 2. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L8-L13` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/703.js#L16-L19) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/703.js#L8-L13)

```diff
- 
-     function os(ss) {
-       return 1 << ss % 8
-     }
-     ts.d(Cs, {
-       OptimizeIndices: () => Ps
+   },
+   68202: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       rgbdEncodePixelShaderWGSL: () => fb
```

#### 3. `bundles/bloxd.io/chunks/js/703.js` (Changed code · before: `L15-L63` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7a4fb6177be4fa3d6787f50487cbc690a4d7a9b25efb896d94eb2bc48857bba8) · [After (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/703.js#L21-L30) · [Before (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/703.js#L15-L63)

```diff
-     class Es {
-       constructor(ss) {
-         this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(ss) {
-         if (ss >= this.size) throw new RangeError("Bit index out of range");
-         const Cs = ks(ss),
-           ts = os(ss);
-         return 0 !== (this._byteArray[Cs] & ts)
-       }
-       set(ss, Cs) {
-         if (ss >= this.size) throw new RangeError("Bit index out of range");
-         const ts = ks(ss),
-           Es = os(ss);
-         Cs ? this._byteArray[ts] |= Es : this._byteArray[ts] &= ~Es
-       }
- ... (33 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57849);
+     const Hb = "rgbdEncodePixelShader",
+       Sb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     Yb.e.ShadersStoreWGSL[Hb] || (Yb.e.ShadersStoreWGSL[Hb] = Sb);
+     const rb = [Vb.b];
+     for (const mb of rb) Yb.e.IncludesShadersStoreWGSL[mb.name] || (Yb.e.IncludesShadersStoreWGSL[mb.name] = mb.shader);
+     const fb = {
+       name: Hb,
+       shader: Sb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/704.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/704.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33)

#### 1. `bundles/bloxd.io/chunks/js/704.js` (Changed code · before: `L4-L5` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/704.js#L4-L147) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/704.js#L4-L5)

```diff
-   67158: (ss, Cs, ts) => {
-     var ks;
+   57947: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57857: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/704.js` (Changed code · before: `L7-L11` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-426c8efbe6a73999b9aec298f8a3c784e6a5acd935d894928f1ec62aaf3d0c33) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/704.js#L149-L171) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/704.js#L7-L11)

```diff
-         ShaderLanguage: () => ks
-       }),
-       function(ss) {
-         ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
-       }(ks || (ks = {}))
+       colorVertexShaderWGSL: () => ab
+     });
+     var Yb = Qb(44028),
+       Vb = Qb(57852),
+       Hb = Qb(57857),
+       Sb = Qb(57888),
+       rb = Qb(57896),
+       fb = Qb(57863),
+       mb = Qb(57933),
+       Ab = Qb(57940),
+       Fb = Qb(57947),
+       wb = Qb(57975),
+       Xb = Qb(57982),
+       Gb = Qb(57992);
+     const Tb = "colorVertexShader",
+       kb = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/705.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/705.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03)

#### 1. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/705.js#L4-L57) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/705.js#L4)

```diff
-   67160: (ss, Cs, ts) => {
+   57966: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bumpVertex",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57882: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L6` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/705.js#L59) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/705.js#L6)

```diff
-       postprocessVertexShader: () => Ps
+       pbrVertexShaderWGSL: () => yb
```

#### 3. `bundles/bloxd.io/chunks/js/705.js` (Changed code · before: `L8-L11` → after: `L61-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c4686c0f4bba3924980a1946b0d47be94d0d437827d25a889df7e173e818c03) · [After (L61-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/705.js#L61-L102) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/705.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "postprocessVertexShader",
-       Es = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028),
+       Vb = Qb(57834),
+       Hb = Qb(57838),
+       Sb = Qb(68401),
+       rb = Qb(57845),
+       fb = Qb(57874),
+       mb = Qb(57849),
+       Ab = Qb(68410),
+       Fb = Qb(57852),
+       wb = Qb(57857),
+       Xb = Qb(57863),
+       Gb = Qb(57866),
+       Tb = Qb(57878),
+       kb = Qb(68418),
+       ib = Qb(57882),
+       ab = Qb(57888),
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/706.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/706.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50)

#### 1. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/706.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/706.js#L4-L6)

```diff
-   67197: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       WorldCodeAiOutOfUsage: () => ns
+   57975: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L8-L73` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/706.js#L8-L11) · [Before (L8-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/706.js#L8-L73)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(1428),
-       Os = ts(1766),
-       zs = ts(2500),
-       hs = ts(1334),
-       ps = ts(1679),
-       xs = ts(56326),
-       Ds = ts(56320),
-       qs = ts(1824),
-       fs = ts(1350),
-       Hs = ts(4117);
-     const Ts = new class {
-       constructor() {
-         this.unanswered = new Map
- ... (50 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
```

#### 3. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L75-L318` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/706.js#L13-L14) · [Before (L75-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/706.js#L75-L318)

```diff
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
-     };
- 
-     function us(ss) {
-       let {
-         title: Cs,
-         typedGems: ts,
-         usagePointsPerGem: os,
-         topUp: zs,
-         extraButton: hs,
-         onToppedUp: ps,
-         onNotEnoughGems: xs
-       } = ss;
-       const {
- ... (228 more removed lines; see GitHub link above)
+       name: Vb,
+       shader: Hb
```

#### 4. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L321` → after: `L17-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L17-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/706.js#L17-L102) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/706.js#L321)

```diff
-   67200: () => {}
+   57888: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertexDeclaration",
+       Hb = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57982: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/707.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/707.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203)

#### 1. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/707.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/707.js#L4-L6)

```diff
-   67202: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       WorldCodeAiNotEnoughGems: () => Ds
+   57975: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L64` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/707.js#L8-L14) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/707.js#L8-L64)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(4117),
-       Os = ts(1766),
-       zs = ts(1645),
-       hs = ts(3790),
-       ps = (ts(67200), ts(1516));
-     const xs = "\0";
- 
-     function Ds(ss) {
-       let {
-         gems: Cs,
-         onCancel: ts,
-         onGetGems: ks
-       } = ss;
- ... (41 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

#### 3. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L67` → after: `L17-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L17-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/707.js#L17-L102) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/707.js#L67)

```diff
-   67200: () => {}
+   57888: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertexDeclaration",
+       Hb = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57982: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/708.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/708.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692)

#### 1. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L4` → after: `L4-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/708.js#L4-L200) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/708.js#L4)

```diff
-   67225: (ss, Cs, ts) => {
+   58093: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bumpFragment",
+       Hb = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58076: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+ ... (181 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L6-L31` → after: `L202-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/708.js#L202-L227) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/708.js#L6-L31)

```diff
-       particlesPixelShader: () => Ss
-     });
-     var ks = ts(43442),
-       os = ts(56961),
-       Es = ts(56966),
-       Ps = ts(57041),
-       Os = ts(57009),
-       zs = ts(56868),
-       hs = ts(56787),
-       ps = ts(57016),
-       xs = ts(57047),
-       Ds = ts(57049),
-       qs = ts(57077),
-       fs = ts(57082);
-     const Hs = "geometryRenderingFragment",
-       Ts = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       geometryPixelShaderWGSL: () => gb
+     });
+     var Yb = Qb(44028),
+       Vb = Qb(58011),
+       Hb = Qb(58081),
+       Sb = Qb(58073),
+       rb = Qb(58040),
+       fb = Qb(58076),
+       mb = Qb(57849),
+       Ab = Qb(68435),
+       Fb = Qb(57834),
+       wb = Qb(68410),
+       Xb = Qb(68578),
+       Gb = Qb(68495),
+       Tb = Qb(58045),
+       kb = Qb(68582),
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/709.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/709.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9)

#### 1. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/709.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/709.js#L4)

```diff
-   67250: (ss, Cs, ts) => {
+   58093: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/709.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/709.js#L6)

```diff
-       allocateF64Mat4: () => os
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/709.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/709.js#L8-L11)

```diff
-     var ks = ts(56635);
- 
-     function os() {
-       return new ks.g(16)
+     var Yb = Qb(44028);
+     const Vb = "bumpFragment",
+       Hb = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

#### 4. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L13` → after: `L16-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L16-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/709.js#L16-L68) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/709.js#L13)

```diff
-     os["@@MAT4_STORAGE_F64@@"] = !0
+   },
+   58076: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     Qb(58040);
+     const Vb = "bumpFragmentFunctions",
+       Hb = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58073: (bb, Lb, Qb) => {
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/710.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/710.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f)

#### 1. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/710.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/710.js#L4)

```diff
-   67259: (ss, Cs, ts) => {
+   58088: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   58081: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L6-L9` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/710.js#L58) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/710.js#L6-L9)

```diff
-       applyLightFoOffset: () => Ps,
-       getFloatingOriginOffset: () => os,
-       lightFoVersion: () => Es,
-       wrapRenderableForFO: () => Os
+       colorPixelShaderWGSL: () => Fb
```

#### 3. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L11-L57` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/710.js#L60-L72) · [Before (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/710.js#L11-L57)

```diff
-     var ks = ts(56637);
- 
-     function os(ss) {
-       const Cs = ss.camera;
-       if (!Cs) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const ts = Cs.worldMatrix;
-       return {
-         x: ts[12],
-         y: ts[13],
-         z: ts[14]
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(58081),
+       Hb = Qb(58085),
+       Sb = Qb(58088),
+       rb = Qb(58122);
+     const fb = "colorPixelShader",
+       mb = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     Yb.e.ShadersStoreWGSL[fb] || (Yb.e.ShadersStoreWGSL[fb] = mb);
+     const Ab = [Vb.b, Hb.b, Sb.b, rb.d];
+     for (const wb of Ab) Yb.e.IncludesShadersStoreWGSL[wb.name] || (Yb.e.IncludesShadersStoreWGSL[wb.name] = wb.shader);
+     const Fb = {
+       name: fb,
+       shader: mb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/711.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/711.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2)

#### 1. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/711.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/711.js#L4-L9)

```diff
-   67266: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts, ks, os, Es, Ps) {
-       const Os = Cs,
-         zs = ks,
-         hs = ts;
-       ss[hs + 0] = Os[zs + 0], ss[hs + 1] = Os[zs + 1], ss[hs + 2] = Os[zs + 2], ss[hs + 3] = Os[zs + 3], ss[hs + 4] = Os[zs + 4], ss[hs + 5] = Os[zs + 5], ss[hs + 6] = Os[zs + 6], ss[hs + 7] = Os[zs + 7], ss[hs + 8] = Os[zs + 8], ss[hs + 9] = Os[zs + 9], ss[hs + 10] = Os[zs + 10 … [truncated]
+   58136: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return Math.floor(bb / 8)
```

#### 2. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L13-L17` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/711.js#L10-L29) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/711.js#L13-L17)

```diff
-       return (Cs, ts, os, Es) => {
-         const Ps = ss.camera;
-         if (!Ps) return void ks(Cs, ts, os, Es, 0, 0, 0);
-         const Os = Ps.worldMatrix;
-         ks(Cs, ts, os, Es, Os[12], Os[13], Os[14])
+       return 1 << bb % 8
+     }
+     Qb.d(Lb, {
+       OptimizeIndices: () => Sb
+     });
+     class Hb {
+       constructor(bb) {
+         this.size = bb, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(bb) {
+         if (bb >= this.size) throw new RangeError("Bit index out of range");
+         const Lb = Yb(bb),
+           Qb = Vb(bb);
+         return 0 !== (this._byteArray[Lb] & Qb)
+       }
+       set(bb, Lb) {
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L20-L23` → after: `L32-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L32-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/711.js#L32-L64) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/711.js#L20-L23)

```diff
-     ts.r(Cs), ts.d(Cs, {
-       makePackMeshWorld: () => os,
-       packMat4IntoF32WithOffset: () => ks
-     })
+ 
+     function Sb(bb) {
+       const Lb = [],
+         Qb = bb.length / 3;
+       for (let Hb = 0; Hb < Qb; Hb++) Lb.push([bb[3 * Hb], bb[3 * Hb + 1], bb[3 * Hb + 2]]);
+       const Yb = new Map;
+       for (let Hb = 0; Hb < Lb.length; Hb++) {
+         const bb = Lb[Hb];
+         for (const Lb of bb) {
+           let bb = Yb.get(Lb);
+           bb || Yb.set(Lb, bb = []), bb.push(Hb)
+         }
+       }
+       const Vb = new Hb(Qb),
+         Sb = [],
+         rb = bb => {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/712.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/712.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a)

#### 1. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L4-L76` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/712.js#L4-L5) · [Before (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/712.js#L4-L76)

```diff
-   67273: (ss, Cs, ts) => {
-     function ks(ss) {
-       return ss.features.has("timestamp-query")
-     }
- 
-     function os(ss) {
-       return ks(ss) ? {
-         device: ss,
-         markerPipeline: ss.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: ss.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
- ... (57 more removed lines; see GitHub link above)
+   68033: (bb, Lb, Qb) => {
+     var Yb;
```

#### 2. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L78-L84` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/712.js#L7-L11) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/712.js#L78-L84)

```diff
-       createGpuFrameTimer: () => os,
-       destroyGpuFrameTimer: () => zs,
-       gpuFrameTimerBegin: () => Es,
-       gpuFrameTimerEnd: () => Ps,
-       gpuFrameTimerResolve: () => Os,
-       gpuTimingSupportedFor: () => ks
-     })
+         ShaderLanguage: () => Yb
+       }),
+       function(bb) {
+         bb[bb.GLSL = 0] = "GLSL", bb[bb.WGSL = 1] = "WGSL"
+       }(Yb || (Yb = {}))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/713.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/713.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d)

#### 1. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L4-L7` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/713.js#L4-L14) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/713.js#L4-L7)

```diff
-   67282: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       for (const ts of ss._frameGraph._tasks)
-         if (ts?._config && ts._colorAttachment && (ts._config.rt === Cs.scRT || ts._config.rst === Cs.scRT)) return ts
+   68036: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       postprocessVertexShader: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "postprocessVertexShader",
+       Hb = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/714.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/714.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a)

#### 1. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L4-L6)

```diff
-   67287: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       createShadowTask: () => Es
+   68076: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       WorldCodeAiOutOfUsage: () => zb
```

#### 2. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L8` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L8-L78) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L8)

```diff
-     var ks = null;
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1477),
+       rb = Qb(1811),
+       fb = Qb(2572),
+       mb = Qb(1395),
+       Ab = Qb(1729),
+       Fb = Qb(57059),
+       wb = Qb(57057),
+       Xb = Qb(1868),
+       Gb = Qb(1403),
+       Tb = Qb(4155);
+     const kb = new class {
+       constructor() {
+         this.unanswered = new Map
+ ... (55 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L11-L68` → after: `L81-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L81-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L81-L110) · [Before (L11-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L11-L68)

```diff
-       return ks?.get(ss)
-     }
- 
-     function Es(ss, Cs) {
-       const ts = new Set;
-       0;
-       const ks = {
-         name: "ED",
-         engine: ss,
-         fT: Cs,
-         _passes: [],
-         async _preload() {
-           const ss = [];
-           for (const ts of Cs.lights) {
-             const Cs = ts.shadowGenerator,
-               ks = Cs ? os(Cs) : null;
- ... (42 more removed lines; see GitHub link above)
+       let {
+         title: Lb,
+         typedGems: Qb,
+         usagePointsPerGem: Vb,
+         topUp: fb,
+         extraButton: mb,
+         onToppedUp: Ab,
+         onNotEnoughGems: Fb
+       } = bb;
+       const {
+         t: Xb
+       } = (0, Sb.F)(), Gb = (0, Tb.usePremiumCurrencyBalance)(), kb = (0, Yb.useRef)(null), [ib, xb] = (0, Yb.useState)(null === Qb ? null : String(Qb)), zb = null !== ib && void 0 !== ib ? ib : String(function(bb) {
+         return Math.max(wb.h, Math.min(100, null !== bb && void 0 !== bb ? bb : 100))
+       }(Gb));
+       (0, Yb.useEffect)((() => {
+         null === ib && null !== Gb && null !== kb.current && (kb.current.value = zb, xb(zb))
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L71` → after: `L113-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L113-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L113-L185) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L71)

```diff
-       return ks
+       return (0, Nb.jsxs)("div", {
+         className: "WorldCodeAiTopUp",
+         children: [(0, Nb.jsxs)("div", {
+           className: "WorldCodeAiTopUpHead",
+           children: [(0, Nb.jsx)("span", {
+             className: "WorldCodeAiTopUpTitle",
+             children: Lb
+           }), (0, Nb.jsxs)("span", {
+             className: "WorldCodeAiTopUpBalance",
+             children: [Xb("superBotXdTopUp:youHave"), " ", (0, Nb.jsx)(lb.d, {
+               className: "WorldCodeAiGemAmount",
+               amount: Gb
+             })]
+           })]
+         }), (0, Nb.jsxs)("div", {
+           className: "WorldCodeAiTopUpEntry",
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L73-L74` → after: `L187-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L187-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L187-L318) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L73-L74)

```diff
-     async function Ps(ss, Cs) {
-       ss._preloadPending = Cs, await (ss._preloadShadowTask?.(Cs)), ss._preloadPending === Cs && (ss._preloadPending = void 0)
+     Qb(68084);
+ 
+     function zb(bb) {
+       var Lb;
+       let {
+         kind: Qb,
+         typedGems: Vb,
+         onGetHyperRank: wb,
+         onNotEnoughGems: Xb,
+         onUseBotXd: Gb,
+         onAsk: Tb
+       } = bb;
+       const {
+         t: ab
+       } = (0, Sb.F)(), lb = (0, Fb.S)(), {
+         status: sb,
+ ... (116 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L76` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/714.js#L320-L321) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/714.js#L76)

```diff
-   }
+   },
+   68084: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/715.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/715.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3)

#### 1. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/715.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/715.js#L4)

```diff
-   67290: (ss, Cs, ts) => {
+   68091: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/715.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/715.js#L6-L9)

```diff
-       A: () => hs,
-       B: () => xs,
-       C: () => ps,
-       X: () => Ds
+       WorldCodeAiNotEnoughGems: () => wb
```

#### 3. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L11-L69` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/715.js#L8-L16) · [Before (L11-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/715.js#L11-L69)

```diff
-     var ks = ts(56626),
-       os = (ss, Cs) => ss.order - Cs.order;
- 
-     function Es(ss, Cs, ts) {
-       ss.pendingDisposers.set(Cs, ts)
-     }
- 
-     function Ps(ss, Cs, ts) {
-       ts && ss.pendingDisposers.get(Cs) === ts && ss.pendingDisposers.delete(Cs)
-     }
-     var Os = null,
-       zs = null;
- 
-     function hs(ss, Cs, ts, ks) {
-       if (!Cs || ts.material !== Cs) return ks ?? Promise.resolve();
-       const os = xs(ss, Cs._buildGroup, ts);
- ... (43 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(4155),
+       rb = Qb(1811),
+       fb = Qb(1702),
+       mb = Qb(3785),
+       Ab = (Qb(68084), Qb(1569));
+     const Fb = "\0";
```

#### 4. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L72-L250` → after: `L19-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L19-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/715.js#L19-L64) · [Before (L72-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/715.js#L72-L250)

```diff
-       const Cs = {
-           Nf: !1,
-           error: null,
-           active: new Set,
-           chains: new WeakMap,
-           generations: new WeakMap,
-           installed: new WeakMap,
-           installedMeshes: new Set,
-           pendingDisposers: new WeakMap,
-           tail: null
-         },
-         ts = ss,
-         hs = {
-           queue: (ts, ps) => {
-             const xs = (Cs.generations.get(ps) ?? 0) + 1,
-               Ds = ps.material;
- ... (163 more removed lines; see GitHub link above)
+       let {
+         gems: Lb,
+         onCancel: Qb,
+         onGetGems: Yb
+       } = bb;
+       const {
+         t: wb
+       } = (0, Hb.F)(), Xb = (0, Sb.usePremiumCurrencyBalance)(), Gb = wb("superBotXdTopUp:notEnoughCost", {
+         cost: `${Fb}cost${Fb}`,
+         balance: `${Fb}balance${Fb}`
+       });
+       return (0, Ab.jsx)(fb.g, {
+         className: "WorldCodeAiNotEnoughGems",
+         title: "homePage:premiumCurrencyNotEnough",
+         subtitle: (0, Ab.jsx)(Ab.Fragment, {
+           children: Gb.split(Fb).map(((bb, Qb) => Qb % 2 === 0 ? bb : (0, Ab.jsx)(mb.d, {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L252-L290` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/715.js#L66-L67) · [Before (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/715.js#L252-L290)

```diff
- 
-     function fs(ss, Cs, ts) {
-       const ks = Cs.installed.get(ts);
-       if (ks) {
-         for (const Cs of ks) zs?.get(Cs)?.scenes.get(ss)?.delete(ts);
-         Cs.installed.delete(ts), Cs.installedMeshes.delete(ts)
-       }
-     }
- 
-     function Hs(ss, Cs, ts) {
-       fs(ss, Cs, ts)
-     }
- 
-     function Ts(ss, Cs, ts, ks, os, Es) {
-       return !Cs.Nf && Cs.generations.get(ks) === Es && ss.meshes.includes(ks) && ks.material === os && os._buildGroup === ts
-     }
- ... (23 more removed lines; see GitHub link above)
+   },
+   68084: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/716.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/716.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711)

#### 1. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/716.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/716.js#L4)

```diff
-   67313: (ss, Cs, ts) => {
+   68114: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/716.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/716.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => Ps
+       particlesPixelShader: () => sb
```

#### 3. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L8-L11` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/716.js#L8-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/716.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "postprocessVertexShader",
-       Es = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028),
+       Vb = Qb(57694),
+       Hb = Qb(57696),
+       Sb = Qb(57767),
+       rb = Qb(57748),
+       fb = Qb(57596),
+       mb = Qb(57519),
+       Ab = Qb(57755),
+       Fb = Qb(57772),
+       wb = Qb(57779),
+       Xb = Qb(57817),
+       Gb = Qb(57819);
+     const Tb = "geometryRenderingFragment",
+       kb = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     Yb.e.IncludesShadersStore[Tb] || (Yb.e.IncludesShadersStore[Tb] = kb);
+     const ib = {
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/717.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/717.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4)

#### 1. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/717.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/717.js#L4-L6)

```diff
-   67323: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       lod3DPixelShader: () => Ps
+   68138: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       allocateF64Mat4: () => Vb
```

#### 2. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/717.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/717.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "lod3DPixelShader",
-       Es = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(57357);
+ 
+     function Vb() {
+       return new Yb.i(16)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/718.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/718.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce)

#### 1. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/718.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/718.js#L4)

```diff
-   67331: (ss, Cs, ts) => {
+   68144: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/718.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/718.js#L6)

```diff
-       lodCubePixelShader: () => Ps
+       applyLightFoOffset: () => Sb,
+       getFloatingOriginOffset: () => Vb,
+       lightFoVersion: () => Hb,
+       wrapRenderableForFO: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L8-L14` → after: `L11-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/718.js#L11-L57) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/718.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "lodCubePixelShader",
-       Es = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(57363);
+ 
+     function Vb(bb) {
+       const Lb = bb.camera;
+       if (!Lb) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const Qb = Lb.worldMatrix;
+       return {
+         x: Qb[12],
+         y: Qb[13],
+         z: Qb[14]
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/719.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/719.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523)

#### 1. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/719.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/719.js#L4)

```diff
-   67335: (ss, Cs, ts) => {
+   68152: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       const rb = Lb,
+         fb = Yb,
+         mb = Qb;
+       bb[mb + 0] = rb[fb + 0], bb[mb + 1] = rb[fb + 1], bb[mb + 2] = rb[fb + 2], bb[mb + 3] = rb[fb + 3], bb[mb + 4] = rb[fb + 4], bb[mb + 5] = rb[fb + 5], bb[mb + 6] = rb[fb + 6], bb[mb + 7] = rb[fb + 7], bb[mb + 8] = rb[fb + 8], bb[mb + 9] = rb[fb + 9], bb[mb + 10] = rb[fb + 10 … [truncated]
+     }
+ 
+     function Vb(bb) {
+       return (Lb, Qb, Vb, Hb) => {
+         const Sb = bb.camera;
+         if (!Sb) return void Yb(Lb, Qb, Vb, Hb, 0, 0, 0);
+         const rb = Sb.worldMatrix;
+         Yb(Lb, Qb, Vb, Hb, rb[12], rb[13], rb[14])
+       }
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L6-L15` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/719.js#L21-L23) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/719.js#L6-L15)

```diff
-       lodPixelShader: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "lodPixelShader",
-       Es = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
+       makePackMeshWorld: () => Vb,
+       packMat4IntoF32WithOffset: () => Yb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/720.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/720.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4)

#### 1. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/720.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/720.js#L4)

```diff
-   67337: (ss, Cs, ts) => {
+   68154: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return bb.features.has("timestamp-query")
+     }
+ 
+     function Vb(bb) {
+       return Yb(bb) ? {
+         device: bb,
+         markerPipeline: bb.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: bb.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/720.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/720.js#L6-L15)

```diff
-       lod3DPixelShaderWGSL: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "lod3DPixelShader",
-       Es = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
+       createGpuFrameTimer: () => Vb,
+       destroyGpuFrameTimer: () => fb,
+       gpuFrameTimerBegin: () => Hb,
+       gpuFrameTimerEnd: () => Sb,
+       gpuFrameTimerResolve: () => rb,
+       gpuTimingSupportedFor: () => Yb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/721.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/721.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8)

#### 1. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/721.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/721.js#L4)

```diff
-   67339: (ss, Cs, ts) => {
+   68157: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       for (const Qb of bb._frameGraph._tasks)
+         if (Qb?._config && Qb._colorAttachment && (Qb._config.rt === Lb.scRT || Qb._config.rst === Lb.scRT)) return Qb
+     }
+ 
+     function Vb(bb, Lb) {
+       const Qb = bb._renderingContexts[bb._renderingContexts.length - 1];
+       if (!Qb?._frameGraph) return;
+       const Vb = Yb(Lb, bb);
+       if (!Vb) return;
+       if (1 === bb.msaaSamples) return void(Vb._config.clr = !1);
+       const Hb = Vb.enabled;
+       Vb._config.clr = !0, Vb.enabled = !1, Lb._beforeRender.unshift((() => {
+         const Lb = Yb(Qb, bb),
+           Sb = Lb?._config.rst === bb.scRT && Lb._config.rt._colorView;
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/721.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/721.js#L6-L15)

```diff
-       lodCubePixelShaderWGSL: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "lodCubePixelShader",
-       Es = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
+       configureSwapchainOverlayScene: () => Vb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/722.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/722.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d)

#### 1. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/722.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/722.js#L4-L6)

```diff
-   67343: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       lodPixelShaderWGSL: () => Ps
+   68161: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       createShadowTask: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/722.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/722.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "lodPixelShader",
-       Es = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = null;
+ 
+     function Vb(bb) {
+       return Yb?.get(bb)
+     }
+ 
+     function Hb(bb, Lb) {
+       const Qb = new Set;
+       0;
+       const Yb = {
+         name: "oF",
+         engine: bb,
+         hT: Lb,
+         _passes: [],
+         async _preload() {
+           const bb = [];
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/723.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/723.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4)

#### 1. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/723.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/723.js#L4)

```diff
-   67345: (ss, Cs, ts) => {
+   68167: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/723.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/723.js#L6)

```diff
-       passPixelShaderWGSL: () => Ps
+       A: () => mb,
+       B: () => Fb,
+       C: () => Ab,
+       X: () => wb
```

#### 3. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/723.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/723.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "passPixelShader",
-       Es = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(57347),
+       Vb = (bb, Lb) => bb.order - Lb.order;
+ 
+     function Hb(bb, Lb, Qb) {
+       bb.pendingDisposers.set(Lb, Qb)
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       Qb && bb.pendingDisposers.get(Lb) === Qb && bb.pendingDisposers.delete(Lb)
+     }
+     var rb = null,
+       fb = null;
+ 
+     function mb(bb, Lb, Qb, Yb) {
+       if (!Lb || Qb.material !== Lb) return Yb ?? Promise.resolve();
+       const Vb = Fb(bb, Lb._buildGroup, Qb);
+ ... (262 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/724.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/724.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc)

#### 1. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/724.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/724.js#L4)

```diff
-   67353: (ss, Cs, ts) => {
+   68189: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/724.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/724.js#L6)

```diff
-       passPixelShader: () => Ps
+       postprocessVertexShaderWGSL: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/724.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/724.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "passPixelShader",
-       Es = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "postprocessVertexShader",
+       Hb = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/725.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452)

#### 1. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/725.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/725.js#L4)

```diff
-   67360: (ss, Cs, ts) => {
+   68208: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/725.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/725.js#L6)

```diff
-       passCubePixelShaderWGSL: () => Ps
+       lod3DPixelShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/725.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/725.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "passCubePixelShader",
-       Es = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "lod3DPixelShader",
+       Hb = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/726.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/726.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0)

#### 1. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/726.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/726.js#L4)

```diff
-   67369: (ss, Cs, ts) => {
+   68212: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/726.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/726.js#L6)

```diff
-       passCubePixelShader: () => Ps
+       lodCubePixelShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/726.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/726.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "passCubePixelShader",
-       Es = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "lodCubePixelShader",
+       Hb = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/727.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/727.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c)

#### 1. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/727.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/727.js#L4)

```diff
-   67386: (ss, Cs, ts) => {
+   68220: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/727.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/727.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => Ps
+       lodPixelShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/727.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/727.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "fxaaPixelShader",
-       Es = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "lodPixelShader",
+       Hb = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/728.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/728.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694)

#### 1. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/728.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/728.js#L4)

```diff
-   67388: (ss, Cs, ts) => {
+   68224: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/728.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/728.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => Ps
+       lod3DPixelShaderWGSL: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/728.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/728.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "fxaaVertexShader",
-       Es = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "lod3DPixelShader",
+       Hb = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/729.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/729.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2)

#### 1. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/729.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/729.js#L4)

```diff
-   67391: (ss, Cs, ts) => {
+   68230: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/729.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/729.js#L6)

```diff
-       fxaaPixelShader: () => Ps
+       lodCubePixelShaderWGSL: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/729.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/729.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "fxaaPixelShader",
-       Es = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "lodCubePixelShader",
+       Hb = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/730.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/730.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a)

#### 1. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/730.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/730.js#L4)

```diff
-   67395: (ss, Cs, ts) => {
+   68233: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/730.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/730.js#L6)

```diff
-       fxaaVertexShader: () => Ps
+       lodPixelShaderWGSL: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/730.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/730.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "fxaaVertexShader",
-       Es = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "lodPixelShader",
+       Hb = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/731.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/731.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d)

#### 1. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/731.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/731.js#L4-L18)

```diff
-   67413: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     ts(56770), ts(56777);
-     const os = "pbrUboDeclaration",
-       Es = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67423: (ss, Cs, ts) => {
+   68235: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/731.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/731.js#L20)

```diff
-       pbrPixelShader: () => vt
+       passPixelShaderWGSL: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/731.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/731.js#L22-L242)

```diff
-     var ks = ts(43442),
-       os = ts(56961),
-       Es = ts(56966),
-       Ps = ts(56970),
-       Os = ts(56955);
-     const zs = "pbrFragmentDeclaration",
-       hs = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     ks.e.IncludesShadersStore[zs] || (ks.e.IncludesShadersStore[zs] = hs);
-     const ps = {
-       name: zs,
-       shader: hs
-     };
-     var xs = ts(56770),
-       Ds = ts(56777),
-       qs = ts(67413),
-       fs = ts(56823),
- ... (205 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "passPixelShader",
+       Hb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/732.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/732.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479)

#### 1. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/732.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/732.js#L4-L6)

```diff
-   67420: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   68241: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       passPixelShader: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/732.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/732.js#L8-L195)

```diff
-     var ks = ts(43442);
-     const os = "harmonicsFunctions",
-       Es = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67470: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "hdrFilteringFunctions",
-       Es = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "passPixelShader",
+       Hb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/733.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/733.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34)

#### 1. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/733.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/733.js#L4-L6)

```diff
-   67420: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   68243: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       passCubePixelShaderWGSL: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/733.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/733.js#L8-L115)

```diff
-     var ks = ts(43442);
-     const os = "harmonicsFunctions",
-       Es = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67621: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     ts(56770), ts(56777);
-     const os = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "passCubePixelShader",
+       Hb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/734.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/734.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea)

#### 1. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/734.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/734.js#L4-L18)

```diff
-   67509: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     ts(57095), ts(57097);
-     const os = "pbrUboDeclaration",
-       Es = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67530: (ss, Cs, ts) => {
+   68248: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/734.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/734.js#L20)

```diff
-       pbrPixelShaderWGSL: () => Tt
+       passCubePixelShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/734.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/734.js#L22-L222)

```diff
-     var ks = ts(43442),
-       os = ts(57254),
-       Es = ts(57262),
-       Ps = ts(57271),
-       Os = ts(57095),
-       zs = ts(57097),
-       hs = ts(67509),
-       ps = ts(57137),
-       xs = ts(67536),
-       Ds = ts(57277),
-       qs = ts(57301);
-     const fs = "samplerFragmentAlternateDeclaration",
-       Hs = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     ks.e.IncludesShadersStoreWGSL[fs] || (ks.e.IncludesShadersStoreWGSL[fs] = Hs);
-     const Ts = {
-       name: fs,
- ... (185 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "passCubePixelShader",
+       Hb = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/735.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/735.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741)

#### 1. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/735.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/735.js#L4-L6)

```diff
-   67525: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   68267: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       fxaaPixelShaderWGSL: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L8-L210` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/735.js#L8-L11) · [Before (L8-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/735.js#L8-L210)

```diff
-     var ks = ts(43442);
-     const os = "harmonicsFunctions",
-       Es = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67575: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "hdrFilteringFunctions",
-       Es = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
- ... (187 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "fxaaPixelShader",
+       Hb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/736.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/736.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f)

#### 1. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/736.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/736.js#L4-L6)

```diff
-   67525: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   68272: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       fxaaVertexShaderWGSL: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L8-L85` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/736.js#L8-L10) · [Before (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/736.js#L8-L85)

```diff
-     var ks = ts(43442);
-     const os = "harmonicsFunctions",
-       Es = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67668: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     ts(57095), ts(57097);
-     const os = "openpbrUboDeclaration",
- ... (62 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "fxaaVertexShader",
+       Hb = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/737.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/737.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5)

#### 1. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/737.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/737.js#L4-L96)

```diff
-   67639: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrDielectricReflectance",
-       Es = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67647: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
- ... (77 more removed lines; see GitHub link above)
+   68275: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L98` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/737.js#L6) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/737.js#L98)

```diff
-       openpbrPixelShader: () => ht
+       fxaaPixelShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L100-L282` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/737.js#L8-L10) · [Before (L100-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/737.js#L100-L282)

```diff
-     var ks = ts(43442),
-       os = ts(56961),
-       Es = ts(56966),
-       Ps = ts(56970),
-       Os = ts(67633),
-       zs = ts(56955);
-     const hs = "openpbrFragmentDeclaration",
-       ps = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     ks.e.IncludesShadersStore[hs] || (ks.e.IncludesShadersStore[hs] = ps);
-     const xs = {
-       name: hs,
-       shader: ps
-     };
-     var Ds = ts(56770),
-       qs = ts(56777),
-       fs = ts(67621),
- ... (167 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "fxaaPixelShader",
+       Hb = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/738.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/738.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb)

#### 1. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/738.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/738.js#L4-L83)

```diff
-   67680: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrDielectricReflectance",
-       Es = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67687: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
- ... (64 more removed lines; see GitHub link above)
+   68282: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L85` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/738.js#L6) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/738.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => Ot
+       fxaaVertexShader: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L87-L266` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/738.js#L8-L11) · [Before (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/738.js#L87-L266)

```diff
-     var ks = ts(43442),
-       os = ts(57254),
-       Es = ts(57262),
-       Ps = ts(57271),
-       Os = ts(57095),
-       zs = ts(57097),
-       hs = ts(67668),
-       ps = ts(57137),
-       xs = ts(67536),
-       Ds = ts(57277),
-       qs = ts(57301),
-       fs = ts(67545);
-     const Hs = "openpbrFragmentSamplersDeclaration",
-       Ts = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     ks.e.IncludesShadersStoreWGSL[Hs] || (ks.e.IncludesShadersStoreWGSL[Hs] = Ts);
-     const Ms = {
- ... (164 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "fxaaVertexShader",
+       Hb = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/739.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/739.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0)

#### 1. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/739.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/739.js#L4)

```diff
-   67730: (ss, Cs, ts) => {
+   68295: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     Qb(57494), Qb(57502);
+     const Vb = "pbrUboDeclaration",
+       Hb = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68310: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/739.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/739.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => Ps
+       pbrPixelShader: () => xQ
```

#### 3. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L8-L11` → after: `L22-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/739.js#L22-L242) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/739.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "textureMergerPixelShader",
-       Es = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028),
+       Vb = Qb(57694),
+       Hb = Qb(57696),
+       Sb = Qb(57702),
+       rb = Qb(57686);
+     const fb = "pbrFragmentDeclaration",
+       mb = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     Yb.e.IncludesShadersStore[fb] || (Yb.e.IncludesShadersStore[fb] = mb);
+     const Ab = {
+       name: fb,
+       shader: mb
+     };
+     var Fb = Qb(57494),
+       wb = Qb(57502),
+       Xb = Qb(68295),
+       Gb = Qb(57550),
+ ... (205 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/740.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/740.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361)

#### 1. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L4-L11` → after: `L4-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L4-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/740.js#L4-L195) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/740.js#L4-L11)

```diff
-   67735: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       textureMergerPixelShader: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "textureMergerPixelShader",
-       Es = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+   68308: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "harmonicsFunctions",
+       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68358: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (176 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/741.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/741.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4)

#### 1. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/741.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/741.js#L4)

```diff
-   67744: (ss, Cs, ts) => {
+   68308: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "harmonicsFunctions",
+       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68519: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L6` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/741.js#L46) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/741.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => Ps
+       openpbrVertexShader: () => LL
```

#### 3. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L8-L11` → after: `L48-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L48-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/741.js#L48-L115) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/741.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "proceduralVertexShader",
-       Es = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "sceneVertexDeclaration",
+       Hb = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     };
+     var rb = Qb(57488);
+     const fb = "openpbrVertexDeclaration",
+       mb = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     Yb.e.IncludesShadersStore[fb] || (Yb.e.IncludesShadersStore[fb] = mb);
+     const Ab = {
+       name: fb,
+       shader: mb
+     };
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/742.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/742.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4)

#### 1. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/742.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/742.js#L4)

```diff
-   67752: (ss, Cs, ts) => {
+   68401: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     Qb(57834), Qb(57838);
+     const Vb = "pbrUboDeclaration",
+       Hb = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68424: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/742.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/742.js#L6)

```diff
-       proceduralVertexShader: () => Ps
+       pbrPixelShaderWGSL: () => GQ
```

#### 3. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L8-L11` → after: `L22-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/742.js#L22-L222) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/742.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "proceduralVertexShader",
-       Es = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028),
+       Vb = Qb(58011),
+       Hb = Qb(58016),
+       Sb = Qb(58020),
+       rb = Qb(57834),
+       fb = Qb(57838),
+       mb = Qb(68401),
+       Ab = Qb(57874),
+       Fb = Qb(68433),
+       wb = Qb(58023),
+       Xb = Qb(58040);
+     const Gb = "samplerFragmentAlternateDeclaration",
+       Tb = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Gb] || (Yb.e.IncludesShadersStoreWGSL[Gb] = Tb);
+     const kb = {
+       name: Gb,
+ ... (185 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/743.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/743.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac)

#### 1. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L4-L11` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/743.js#L4-L210) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/743.js#L4-L11)

```diff
-   67767: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       greasedLinePixelShaderWGSL: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "greasedLinePixelShader",
-       Es = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
+   68418: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "harmonicsFunctions",
+       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68474: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (191 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/744.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/744.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412)

#### 1. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L4` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/744.js#L4-L31) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/744.js#L4)

```diff
-   67776: (ss, Cs, ts) => {
+   68418: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "harmonicsFunctions",
+       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68569: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L6` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/744.js#L33) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/744.js#L6)

```diff
-       greasedLinePixelShader: () => Ps
+       openpbrVertexShaderWGSL: () => Zb
```

#### 3. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L8-L11` → after: `L35-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L35-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/744.js#L35-L88) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/744.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "greasedLinePixelShader",
-       Es = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
+     var Yb = Qb(44028),
+       Vb = Qb(57834),
+       Hb = Qb(57838),
+       Sb = Qb(68569),
+       rb = Qb(57845),
+       fb = Qb(57874),
+       mb = Qb(57849),
+       Ab = Qb(68410),
+       Fb = Qb(57852),
+       wb = Qb(57857),
+       Xb = Qb(57863),
+       Gb = Qb(57866),
+       Tb = Qb(57878),
+       kb = Qb(68418);
+     const ib = "openpbrNormalMapVertexDeclaration",
+       ab = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/745.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/745.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990)

#### 1. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L4-L7` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/745.js#L4-L45) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/745.js#L4-L7)

```diff
-   67783: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       rebuildScenePbrPipelines: () => Os,
-       rebuildSceneRenderables: () => zs
+   68536: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "openpbrDielectricReflectance",
+       Hb = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68543: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (26 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L9-L15` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/745.js#L47-L53) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/745.js#L9-L15)

```diff
-     var ks = ts(56626),
-       os = (ss, Cs) => ss.order - Cs.order,
-       Es = 8,
-       Ps = ss => zs(ss);
-     async function Os(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await hs(ss, "pbr", Cs)
+     var Yb = Qb(44028);
+     const Vb = "openpbrSubsurfaceLayerData",
+       Hb = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

#### 3. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L17-L18` → after: `L55-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L55-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/745.js#L55-L80) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/745.js#L17-L18)

```diff
-     async function zs(ss) {
-       await hs(ss, void 0, !1)
+   },
+   68552: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "openpbrTransmissionLayerData",
+       Hb = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68519: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L20-L192` → after: `L82-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L82-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/745.js#L82-L288) · [Before (L20-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/745.js#L20-L192)

```diff
-     async function hs(ss, Cs, Os) {
-       const zs = ss;
-       if (!zs._built && !Os) return;
-       const hs = zs._lightListVersion ?? 0,
-         ps = zs.surface.engine,
-         xs = ss => {
-           zs._z ? ss.forEach((ss => ss())) : (0, ks.f)(ps, (() => ss.forEach((ss => ss()))))
-         };
-       let Ds = !1,
-         qs = !1,
-         fs = !1,
-         Hs = !1;
-       try {
-         for (let ss = 1;; ss++) {
-           if (void 0 !== Cs) {
-             await Ts();
- ... (157 more removed lines; see GitHub link above)
+   },
+   68530: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "sceneFragmentDeclaration",
+       Hb = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68524: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+ ... (191 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/93.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/93.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b)

#### 1. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L4)

```diff
-   36550: (ss, Cs, ts) => {
+   11510: (bb, Lb) => {
+     Lb.c = 8, Lb.j = function(bb, Lb, Qb, Yb) {
+       if (!Array.isArray(bb)) return !!bb;
+       Lb -= Math.floor(Lb), Qb -= Math.floor(Qb), Yb -= Math.floor(Yb);
+       for (var Vb = 0; Vb < bb.length; Vb += 6)
+         if (Lb >= bb[Vb] && Lb < bb[Vb + 3] && Qb >= bb[Vb + 1] && Qb < bb[Vb + 4] && Yb >= bb[Vb + 2] && Yb < bb[Vb + 5]) return !0;
+       return !1
+     }, Lb.f = function(bb) {
+       for (var Lb = [], Qb = 0; Qb < bb.length; Qb++) {
+         var Yb = bb[Qb];
+         if (2 !== Yb.length || 3 !== Yb[0].length || 3 !== Yb[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var Vb = 0; Vb < 3; Vb++) {
+           var Hb = Yb[0][Vb],
+             Sb = Yb[1][Vb];
+           if (!Number.isInteger(Hb) || !Number.isInteger(Sb) || Hb < 0 || Sb > 8 || Hb >= Sb) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           Lb[6 * Qb + Vb] = Hb / 8, Lb[6 * Qb + Vb + 3] = Sb / 8
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L6` → after: `L27-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L27-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L27-L156) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L6)

```diff
-       e: () => ks
+       A: () => Hb,
+       C: () => Xb,
+       E: () => Tb,
+       I: () => Gb,
+       L: () => mb,
+       M: () => wb,
+       d: () => Yb,
+       h: () => Vb,
+       l: () => kb,
+       o: () => fb,
+       r: () => ib,
+       u: () => rb,
+       x: () => Sb
+     });
+     const Yb = 51 == Qb.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       Vb = .002,
+ ... (114 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L9-L35` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L160-L161) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L9-L35)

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

#### 4. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L37-L63` → after: `L163-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L163-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L163-L185) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L37-L63)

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
+       Hb = "Belt Tunnel",
+       Sb = 5,
+       rb = "|exit";
+ 
+     function fb(bb, Lb) {
+       return Lb ? `${Hb}|meta|rot${bb}${rb}` : 1 === bb ? Hb : `${Hb}|meta|rot${bb}`
+     }
+ 
+     function mb(bb) {
+       return bb.endsWith(rb) && bb.startsWith(`${Hb}|`)
+     }
+     const Ab = [
+         [0, -1],
+         [-1, 0],
+         [0, 1],
+         [1, 0]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L65-L91` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L187-L190) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L65-L91)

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
+       Gb = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
```

#### 6. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L93-L119` → after: `L192-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L192-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L192-L272) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L93-L119)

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
+       Tb = "|right";
+ 
+     function kb(bb) {
+       return bb.split("|")[0] !== Fb ? null : bb.endsWith(Xb.leftFront) ? "leftFront" : bb.endsWith(Xb.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function ib(bb, Lb, Qb) {
+       return function(bb) {
+         const Lb = kb(bb);
+         return null === Lb ? [] : Gb[Lb]
+       }(bb).map((bb => "right" === bb ? [Qb, -Lb] : "left" === bb ? [-Qb, Lb] : [Lb, Qb]))
+     }
+ 
+     function ab(bb) {
+       return bb.split("|")[0] === wb && bb.endsWith(Tb)
+     }
+ ... (65 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L121-L146` → after: `L274-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L274-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L274-L281) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L121-L146)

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

#### 8. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L148-L173` → after: `L283-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L283-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L283-L662) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L148-L173)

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
+       PG: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...Xb.ne],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function gb(bb, Lb) {
+       let {
+         textureAnimation: Qb,
+         rotatable: Yb = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L175-L205` → after: `L664-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L664-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L664-L902) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L175-L205)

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
+       pb = {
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

#### 10. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L207-L234` → after: `L904-L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L904-L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L904-L13042) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L207-L234)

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
+       Mb = {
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

#### 11. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L236-L262` → after: `L13044-L13288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR13044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L13044-L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L13044-L13288) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L236-L262)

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
+       Zb = bb => 0 === bb ? Nb.e : ub[bb].name;
+ 
+     function nb(bb) {
+       return null !== ub[bb].meta.open
+     }
+     const vb = ub.Unloaded.id,
+       Rb = {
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

#### 12. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L264-L292` → after: `L13290-L13622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR13290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L13290-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L13290-L13622) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L264-L292)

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
+       [db, bL] = Object.entries(ub).at(-1);
+     if (db !== Object.keys(Rb).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${db}": ${bL.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
+     Object.entries(Rb).forEach((bb => {
+       let [Lb, Qb] = bb;
+       if (ub[Lb].id !== Qb) throw new Error(`${Lb} id is not ${Qb}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
+     }));
+     for (const QL of kb.v) {
+       const bb = (0, Xb.lc)(QL);
+       if (!ub[bb]) throw new Error(`Missing Mob Spawner Block for mob type ${QL}: please add '...getMobSpawnerBlock("${QL}"),' to the end of blockInitInfo.ts`)
+     }
+     for (const QL of ib.h) {
+       var LL;
+       if (null === (LL = ib.f[QL]) || void 0 === LL || !LL.supportsFriendship) continue;
+       const bb = (0, Xb.ic)(QL);
+       if (!ub[bb]) throw new Error(`Missing Mob Painting Block for mob type ${QL}: please add '...getMobPaintingBlock("${QL}"),' to the end of blockInitInfo`)
+     }
+ ... (317 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L294-L322` → after: `L13624-L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR13624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L13624-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L13624-L15195) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L294-L322)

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
+       ab = [(0, Yb.f)([
+         [
+           [0, 0, 7],
+           [8, 8, 8]
+         ]
+       ]), (0, Yb.f)([
+         [
+           [7, 0, 0],
+           [8, 8, 8]
+         ]
+       ]), (0, Yb.f)([
+         [
+           [0, 0, 0],
+           [8, 8, 1]
+         ]
+       ]), (0, Yb.f)([
+ ... (1556 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L324-L351` → after: `L15197-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15197-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15197-L15198) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L324-L351)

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
+       Ab = {
+         underside: "electric_drill_bottom"
```

#### 15. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L353-L379` → after: `L15200-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15200-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15200-L15201) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L353-L379)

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
+       Fb = {
+         underside: "deep_drill_bottom"
```

#### 16. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L381-L409` → after: `L15203-L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15203-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15203-L15204) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L381-L409)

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
+       wb = {
+         backRuns: !0
```

#### 17. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L411-L438` → after: `L15206-L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15206-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15206-L15207) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L411-L438)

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
+       Xb = {
+         backRuns: !0
```

#### 18. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L440-L465` → after: `L15209-L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15209-L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15209-L15210) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L440-L465)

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
+       Gb = {
+         underside: "sky_tap_bottom"
```

#### 19. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L467-L494` → after: `L15212-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15212-L15213) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L467-L494)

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
+       Tb = {
+         uniform: !0
```

#### 20. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L496-L524` → after: `L15215-L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15215-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15215-L15302) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L496-L524)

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
+       kb = {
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
+ ... (72 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L527` → after: `L15369-L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L15369-L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/93.js#L15369-L16575) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/93.js#L527)

```diff
-     for (const os of Object.values(ks)) os.msPerRound = 60 / os.fireRate * 1e3, os.msPerRoundTouchScreen = void 0 !== os.fireRateWithHeldTouch ? 60 / os.fireRateWithHeldTouch * 1e3 : os.msPerRound, os.cadenceMs ??= os.msPerRound, os.altYVelocityInaccuracy ??= os.yVelocityInaccura … [truncated]
+ 
+     function mb(bb) {
+       return {
+         front: "output",
+         underside: `${bb}_bottom`,
+         mirroredSides: !0,
+         backRuns: !0
+       }
+     }
+     const Ab = "Fluid Pipe",
+       Fb = "Coolant Pipe";
+ 
+     function wb(bb) {
+       return bb === Ab || bb === Fb
+     }
+     const Xb = "Full",
+ ... (1191 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/94.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/94.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030)

#### 1. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/94.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/94.js#L4)

```diff
-   40145: (ss, Cs, ts) => {
+   36831: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/94.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/94.js#L6)

```diff
-       b: () => os
+       e: () => Yb
```

#### 3. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L64-L9140` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/94.js#L9-L524) · [Before (L64-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/94.js#L64-L9140)

```diff
-       name: "diamondVariants",
-       materials: Es.m,
-       kinds: Es.i.map((ss => ss.trimStart())),
-       inheritsFrom: ss => ({
-         material: "Diamond",
-         kind: ss
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (ss, Cs) => {
-         if ("Fragment" === Cs) return {
-           translationKey: "Magmasteel" === ss ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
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

#### 4. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L9210-L9666` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/94.js#L527) · [Before (L9210-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/94.js#L9210-L9666)

```diff
-     for (const Fs of ["Arc Caster", "Power Coupler", "Advanced Coupler", "Nova Coupler"]) Hs[Fs].firstPersonHeldRotationOffset = Hs.Flashlight.firstPersonHeldRotationOffset, Hs[Fs].thirdPersonHeldRotationOffset = Hs.Flashlight.thirdPersonHeldRotationOffset;
-     for (const Fs of [11, 12, 13, 14, 15]) Hs[`Core Tier ${Fs}`] = {
-       displayName: {
-         translationKey: `item:coreTier${Fs}`
-       },
-       description: {
-         translationKey: `item:coreTier${Fs}Description`
-       },
-       type: "Item",
-       textureInfo: "core_tier_5",
-       weight: 1,
-       heldItemScale: 1,
-       stackable: !0,
-       showInCreativeInven: !1
-     };
-     for (const [Fs, Bs, bs, cs] of [
- ... (441 more removed lines; see GitHub link above)
+     for (const Vb of Object.values(Yb)) Vb.msPerRound = 60 / Vb.fireRate * 1e3, Vb.msPerRoundTouchScreen = void 0 !== Vb.fireRateWithHeldTouch ? 60 / Vb.fireRateWithHeldTouch * 1e3 : Vb.msPerRound, Vb.cadenceMs ??= Vb.msPerRound, Vb.altYVelocityInaccuracy ??= Vb.yVelocityInaccura … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/95.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/95.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557)

#### 1. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/95.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/95.js#L4)

```diff
-   40132: (ss, Cs, ts) => {
+   40591: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     var Yb = Qb(40597);
+ 
+     function Vb() {
+       const bb = {},
+         Lb = (Lb, Qb) => {
+           bb[Lb] = {
+             type: "Item",
+             textureInfo: "off_roader",
+             heldItemGlb: Qb,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L7` → after: `L134-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L134-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/95.js#L134-L9432) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/95.js#L7)

```diff
-       g: () => os
+       e: () => sb,
+       f: () => xb,
+       j: () => Nb,
+       n: () => Jb,
+       r: () => Kb,
+       t: () => Pb
+     });
+     var Yb = Qb(445),
+       Vb = Qb(11533),
+       Hb = Qb(6028),
+       Sb = Qb(11506),
+       rb = Qb(11521),
+       fb = Qb(40560),
+       mb = Qb(40567),
+       Ab = Qb(40575),
+       Fb = Qb(40580),
+ ... (9283 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L9-L10` → after: `L9434-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L9434-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/95.js#L9434-L9666) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/95.js#L9-L10)

```diff
-     const ks = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       os = 51 == ts.j ? ["canAutoStep", "speedMultiplier"] : null
+     var Yb = Qb(445),
+       Vb = Qb(740),
+       Hb = Qb(11521),
+       Sb = Qb(36831);
+ 
+     function rb(bb, Lb) {
+       console.assert("meta|charging1" === Lb.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|charging1");
+       const Qb = {
+         ...Lb
+       };
+       return delete Qb.rootMetaDesc, {
+         [bb]: {
+           ...Lb,
+           textureInfo: Lb.textureName
+         },
+         [`${bb}|meta|charging2`]: {
+ ... (217 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 1. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4-L340` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/96.js#L4-L10) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/96.js#L4-L340)

```diff
-   40135: (ss, Cs, ts) => {
-     if (ts.d(Cs, {
-         e: () => zs,
-         h: () => os,
-         l: () => Ps,
-         o: () => Es,
-         p: () => Ss,
-         s: () => Ms
-       }), 51 == ts.j) var ks = ts(40139);
-     const os = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       Es = ["Blade", "Guard", "Handle"],
-       Ps = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   40575: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb,
+       d: () => Vb
+     });
+     const Yb = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       Vb = 51 == Qb.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/97.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/97.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8)

#### 1. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L4-L35` → after: `L4-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L4-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/97.js#L4-L339) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/97.js#L4-L35)

```diff
-   40149: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => zs,
-       e: () => os,
-       g: () => ks,
-       i: () => hs,
-       m: () => ps,
-       q: () => Es,
-       u: () => Ps
-     });
-     const ks = 51 == ts.j ? [0, -.55, .15] : null,
-       os = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
- 
-     function Es(ss) {
-       return `Car Dash ${ss} Silhouette`
-     }
- ... (16 more removed lines; see GitHub link above)
+   40580: (bb, Lb, Qb) => {
+     if (Qb.d(Lb, {
+         c: () => fb,
+         e: () => Vb,
+         f: () => Sb,
+         h: () => Hb,
+         j: () => sb,
+         l: () => ib
+       }), 51 == Qb.j) var Yb = Qb(40584);
+     const Vb = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       Hb = ["Blade", "Guard", "Handle"],
+       Sb = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (320 more added lines; see GitHub link above)
```
