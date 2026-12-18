# Changed — Bundle Modifications Report (Part 071 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `71 / 133` (**325** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 070](part-070.md) · [Part 072 →](part-072.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L17)

```diff
-   56277: (OO, DO, MO) => {
+   55678: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L19` → after: `L19-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L19-L32) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L19)

```diff
-       d: () => IO
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55671: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L23` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L34-L36) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragmentDeclaration",
-       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L30` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L43-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L43-L56) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L30)

```diff
-   56297: (OO, DO, MO) => {
+   55721: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55732: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L34-L36` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L60-L62) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragment",
-       HO = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L43` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L69) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L43)

```diff
-   56284: (OO, DO, MO) => {
+   55696: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L47-L49` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L73-L75) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragmentDeclaration",
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L56` → after: `L82-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L82-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L82-L109) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L56)

```diff
-   56154: (OO, DO, MO) => {
+   55664: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     Ne(55659), Ne(55661);
+     const qe = "defaultUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55736: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L60` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L113-L126) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L60)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55668: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L69` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L135) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L69)

```diff
-   56194: (OO, DO, MO) => {
+   55683: (ee, Pe, Ne) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L71` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L137) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L71)

```diff
-       b: () => IO
+       d: () => Ye
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L73` → after: `L139-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L139-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L139-L165) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L73)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "instancesDeclaration",
+       ye = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55718: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "instancesVertex",
+       ye = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L82` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L174-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L174-L187) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L82)

```diff
-   56295: (OO, DO, MO) => {
+   55745: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55689: (ee, Pe, Ne) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L86-L88` → after: `L191-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L191-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L191-L206) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L86-L88)

```diff
-     var TO = MO(43051);
-     const SO = "logDepthFragment",
-       HO = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "mainUVVaryingDeclaration",
+       ye = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55661: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "meshUboDeclaration",
+       ye = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L95` → after: `L213-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L213-L239) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L95)

```diff
-   68951: (OO, DO, MO) => {
+   55659: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "sceneUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55740: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L97` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L241) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L97)

```diff
-       skyPixelShader: () => XO
+       defaultVertexShader: () => WP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L99-L108` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L243-L245) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L99-L108)

```diff
-     var TO = MO(43051),
-       SO = MO(56277),
-       HO = MO(56194),
-       IO = MO(56284),
-       uO = MO(56154),
-       kO = MO(56292),
-       aO = MO(56295),
-       QO = MO(56297);
-     const LO = "imageProcessingCompatibility",
-       gO = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "decalVertexDeclaration",
+       ye = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L114-L115` → after: `L251-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L251-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L251-L389) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L114-L115)

```diff
-       EO = "skyPixelShader",
-       PO = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+       te = "defaultVertexDeclaration",
+       le = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Me.e.IncludesShadersStore[te] || (Me.e.IncludesShadersStore[te] = le);
+     const se = {
+       name: te,
+       shader: le
+     };
+     var Qe = Ne(55659),
+       xe = Ne(55661),
+       Re = Ne(55664);
+     const Le = "uvAttributeDeclaration",
+       me = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
+     Me.e.IncludesShadersStore[Le] || (Me.e.IncludesShadersStore[Le] = me);
+     const he = {
+       name: Le,
+       shader: me
+ ... (123 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L117` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L391) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L117)

```diff
-     const xO = [SO.d, HO.b, IO.d, uO.d, kO.c, aO.c, QO.e, zO];
+     const zP = [Ye, se, Qe.c, xe.e, Re.b, he, ue.e, He.b, Xe.b, de.d, Se, Ze.c, ze, De, Je.d, ve.d, ne, Ee, ge, Be, Ce.d, ie, ae, be.d, eP.b, PP.c, qP, tP, QP, LP, mP.e, hP.e, XP, dP.d, SP, ZP.e];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L4)

```diff
-   56154: (OO, DO, MO) => {
+   55664: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L6)

```diff
-       d: () => IO
+       b: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "helperFunctions",
-       HO = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Me = Ne(42965);
+     Ne(55659), Ne(55661);
+     const qe = "defaultUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L18-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L18-L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L17)

```diff
-   67209: (OO, DO, MO) => {
+   55689: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "mainUVVaryingDeclaration",
+       ye = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55661: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L19)

```diff
-       rgbdDecodePixelShader: () => kO
+       defaultPixelShader: () => AP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L21-L24` → after: `L61-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L61-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L61-L225) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L21-L24)

```diff
-     var TO = MO(43051),
-       SO = MO(56154);
-     const HO = "rgbdDecodePixelShader",
-       IO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     var Me = Ne(42965);
+     const qe = "decalFragmentDeclaration",
+       ye = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+         name: qe,
+         shader: ye
+       },
+       te = "defaultFragmentDeclaration",
+       le = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Me.e.IncludesShadersStore[te] || (Me.e.IncludesShadersStore[te] = le);
+     const se = {
+       name: te,
+       shader: le
+     };
+     var Qe = Ne(55659),
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L26` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/389.js#L227) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/389.js#L26)

```diff
-     const uO = [SO.d];
+     const pP = [Ye, se, Qe.c, xe.e, Re.b, Le.b, me.e, He, Xe.c, de.e, Se, Ke, ke, ve, ne, Ee, ge, Be, Ie, ie.e, Oe.d, be, NP, yP, YP.c, tP.d, lP.d, sP.b, RP, hP, XP, FP, jP, KP.c, zP.b, DP];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/390.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/390.js#L4)

```diff
-   56154: (OO, DO, MO) => {
+   55797: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55783: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+ ... (24 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L8` → after: `L47-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L47-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/390.js#L47-L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/390.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "fogFragmentDeclaration",
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55668: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L17-L19` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/390.js#L69-L71) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/390.js#L17-L19)

```diff
-   67219: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       rgbdEncodePixelShader: () => kO
+   55770: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L27` → after: `L73-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L73-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/390.js#L73-L142) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L27)

```diff
-     var TO = MO(43051),
-       SO = MO(56154);
-     const HO = "rgbdEncodePixelShader",
-       IO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     TO.e.ShadersStore[HO] || (TO.e.ShadersStore[HO] = IO);
-     const uO = [SO.d];
-     for (const aO of uO) TO.e.IncludesShadersStore[aO.name] || (TO.e.IncludesShadersStore[aO.name] = aO.shader);
+     var Me = Ne(42965);
+     const qe = "imageProcessingDeclaration",
+       ye = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55777: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "imageProcessingFunctions",
+       ye = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+ ... (54 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   56215: (OO, DO, MO) => {
+   55797: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimation",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L17)

```diff
-   56166: (OO, DO, MO) => {
+   55783: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L19)

```diff
-       e: () => IO
+       c: () => Ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimationDeclaration",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragmentDeclaration",
+       ye = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L30)

```diff
-   56157: (OO, DO, MO) => {
+   55802: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L32)

```diff
-       e: () => IO
+       b: () => Ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "bonesDeclaration",
-       HO = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragment",
+       ye = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L43)

```diff
-   56206: (OO, DO, MO) => {
+   55791: (ee, Pe, Ne) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L45)

```diff
-       b: () => IO
+       d: () => Ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "bonesVertex",
-       HO = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragmentDeclaration",
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L56)

```diff
-   56223: (OO, DO, MO) => {
+   55668: (ee, Pe, Ne) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L58)

```diff
-       c: () => IO
+       e: () => Ye
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L62)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L69)

```diff
-   56184: (OO, DO, MO) => {
+   55711: (ee, Pe, Ne) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L71)

```diff
-       e: () => IO
+       d: () => Ye
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L73-L75)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L82)

```diff
-   56231: (OO, DO, MO) => {
+   55800: (ee, Pe, Ne) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L84)

```diff
-       d: () => IO
+       c: () => Ye
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L86-L88)

```diff
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "logDepthFragment",
+       ye = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L95-L97)

```diff
-   56190: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
+   68497: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       skyPixelShader: () => He
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L99-L101` → after: `L99-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L99-L108) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L99-L101)

```diff
-     var TO = MO(43051);
-     const SO = "fogVertexDeclaration",
-       HO = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Me = Ne(42965),
+       qe = Ne(55783),
+       ye = Ne(55711),
+       Ye = Ne(55791),
+       te = Ne(55668),
+       le = Ne(55797),
+       se = Ne(55800),
+       Qe = Ne(55802);
+     const xe = "imageProcessingCompatibility",
+       Re = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L104-L164` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L111-L115) · [Before (L104-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L104-L164)

```diff
-       name: SO,
-       shader: HO
-     }
-   },
-   56171: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "instancesDeclaration",
-       HO = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
- ... (45 more removed lines; see GitHub link above)
+         name: xe,
+         shader: Re
+       },
+       me = "skyPixelShader",
+       he = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L166` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/391.js#L117) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/391.js#L166)

```diff
-     const XO = [SO.e, HO.e, IO.e, uO.c, kO.b, aO.c, QO.b, LO.b, gO.c, zO.d, EO.d];
+     const ue = [qe.c, ye.d, Ye.d, te.e, le.b, se.c, Qe.b, Le];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   56223: (OO, DO, MO) => {
+   55668: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L6)

```diff
-       c: () => IO
+       e: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L17-L19)

```diff
-   56184: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
+   66627: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdDecodePixelShader: () => le
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L21-L94)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56231: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55668);
+     const ye = "rgbdDecodePixelShader",
+       Ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/392.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/392.js#L96)

```diff
-     const gO = [SO.e, HO.c, IO.b, uO.c, kO.d, aO.d];
+     const te = [qe.e];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L4)

```diff
-   56223: (OO, DO, MO) => {
+   55668: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L6)

```diff
-       c: () => IO
+       e: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L17-L19)

```diff
-   56184: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
+   66652: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdEncodePixelShader: () => le
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L21-L94)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56231: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55668);
+     const ye = "rgbdEncodePixelShader",
+       Ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/393.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/393.js#L96)

```diff
-     const gO = [SO.b, HO.e, IO.c, uO.c, kO.d, aO.d];
+     const te = [qe.e];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L4)

```diff
-   56292: (OO, DO, MO) => {
+   55729: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L17)

```diff
-   56277: (OO, DO, MO) => {
+   55678: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L19)

```diff
-       d: () => IO
+       b: () => Ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragmentDeclaration",
-       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L30)

```diff
-   56297: (OO, DO, MO) => {
+   55671: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L32)

```diff
-       e: () => IO
+       b: () => Ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragment",
-       HO = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L43)

```diff
-   56284: (OO, DO, MO) => {
+   55721: (ee, Pe, Ne) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L45)

```diff
-       d: () => IO
+       b: () => Ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragmentDeclaration",
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L56)

```diff
-   56476: (OO, DO, MO) => {
+   55732: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55696: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+ ... (76 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L58)

```diff
-       colorPixelShader: () => LO
+       colorVertexShader: () => Xe
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L60-L66` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L151-L164) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L60-L66)

```diff
-     var TO = MO(43051),
-       SO = MO(56277),
-       HO = MO(56284),
-       IO = MO(56292),
-       uO = MO(56297);
-     const kO = "colorPixelShader",
-       aO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     var Me = Ne(42965),
+       qe = Ne(55671),
+       ye = Ne(55678),
+       Ye = Ne(55696),
+       te = Ne(55704),
+       le = Ne(55683),
+       se = Ne(55718),
+       Qe = Ne(55721),
+       xe = Ne(55729),
+       Re = Ne(55732),
+       Le = Ne(55736),
+       me = Ne(55740);
+     const he = "colorVertexShader",
+       ue = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L68` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/394.js#L166) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/394.js#L68)

```diff
-     const QO = [SO.d, HO.d, IO.c, uO.e];
+     const He = [qe.b, ye.b, Ye.d, te.d, le.d, se.d, Qe.b, xe.c, Re.e, Le.e, me.d];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L4-L17)

```diff
-   56372: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimation",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56334: (OO, DO, MO) => {
+   55732: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L21-L60` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L8) · [Before (L21-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L21-L60)

```diff
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimationDeclaration",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56330: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "bonesDeclaration",
-       HO = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (24 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L62-L63` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L10-L11) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L62-L63)

```diff
-       HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L17) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L69)

```diff
-   56350: (OO, DO, MO) => {
+   55696: (ee, Pe, Ne) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L71` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L19) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L71)

```diff
-       c: () => IO
+       d: () => Ye
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L73` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L21) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L73)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L75-L76` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L23-L24) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L75-L76)

```diff
-       HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L82-L96` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L30) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L82-L96)

```diff
-   56319: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(43051);
-     MO(56303), MO(56311);
-     const SO = "defaultUboDeclaration",
-       HO = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56381: (OO, DO, MO) => {
+   55736: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L100` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L34) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L100)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L102-L103` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L36-L37) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L102-L103)

```diff
-       HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L109` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L43) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L109)

```diff
-   56353: (OO, DO, MO) => {
+   55704: (ee, Pe, Ne) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L111` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L45) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L111)

```diff
-       b: () => IO
+       d: () => Ye
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L113` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L47) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L113)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L115-L116` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L49-L50) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L115-L116)

```diff
-       HO = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L122-L148` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L56) · [Before (L122-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L122-L148)

```diff
-   56322: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "helperFunctions",
-       HO = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56336: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
- ... (11 more removed lines; see GitHub link above)
+   55711: (ee, Pe, Ne) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L152-L165` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L60) · [Before (L152-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L152-L165)

```diff
-     var TO = MO(43051);
-     const SO = "instancesVertex",
-       HO = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56357: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L167-L168` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L62-L63) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L167-L168)

```diff
-       HO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L174` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L69) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L174)

```diff
-   56394: (OO, DO, MO) => {
+   55745: (ee, Pe, Ne) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L178` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L73) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L178)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L180-L181` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L75-L76) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L180-L181)

```diff
-       HO = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L187-L239` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L82) · [Before (L187-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L187-L239)

```diff
-   56341: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "mainUVVaryingDeclaration",
-       HO = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56311: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
- ... (37 more removed lines; see GitHub link above)
+   68477: (ee, Pe, Ne) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L241-L385` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/395.js#L84-L97) · [Before (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/395.js#L241-L385)

```diff
-       defaultVertexShaderWGSL: () => sD
-     });
-     var TO = MO(43051),
-       SO = MO(56303),
-       HO = MO(56311),
-       IO = MO(56319);
-     const uO = "uvAttributeDeclaration",
-       kO = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[uO] || (TO.e.IncludesShadersStoreWGSL[uO] = kO);
-     const aO = {
-       name: uO,
-       shader: kO
-     };
-     var QO = MO(56322),
-       LO = MO(56330),
-       gO = MO(56334),
- ... (129 more removed lines; see GitHub link above)
+       particlesVertexShader: () => Le
+     });
+     var Me = Ne(42965),
+       qe = Ne(55696),
+       ye = Ne(55704),
+       Ye = Ne(55711),
+       te = Ne(55732),
+       le = Ne(55736),
+       se = Ne(55745);
+     const Qe = "particlesVertexShader",
+       xe = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Me.e.ShadersStore[Qe] || (Me.e.ShadersStore[Qe] = xe);
+     const Re = [qe.d, ye.d, Ye.d, te.e, le.e, se.e];
+     for (const me of Re) Me.e.IncludesShadersStore[me.name] || (Me.e.IncludesShadersStore[me.name] = me.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/396.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/396.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L44` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L4) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L4-L44)

```diff
-   56437: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56427: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
- ... (25 more removed lines; see GitHub link above)
+   55732: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L48-L51` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L48-L51)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragment",
-       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L57` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L17) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L57)

```diff
-   56432: (OO, DO, MO) => {
+   55696: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L59-L111` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L19) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L59-L111)

```diff
-       e: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "fogFragmentDeclaration",
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56322: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(43051);
- ... (37 more removed lines; see GitHub link above)
+       d: () => Ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L113-L116` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L21-L24) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L113-L116)

```diff
-     var TO = MO(43051);
-     const SO = "logDepthDeclaration",
-       HO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L122` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L30) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L122)

```diff
-   56439: (OO, DO, MO) => {
+   55736: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L126-L129` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L34-L37) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L126-L129)

```diff
-     var TO = MO(43051);
-     const SO = "logDepthFragment",
-       HO = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "fogVertex",
+       ye = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L135` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L43) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L135)

```diff
-   56341: (OO, DO, MO) => {
+   55704: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L139-L142` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L47-L50) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L139-L142)

```diff
-     var TO = MO(43051);
-     const SO = "mainUVVaryingDeclaration",
-       HO = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L148` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L56) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L148)

```diff
-   56451: (OO, DO, MO) => {
+   55711: (ee, Pe, Ne) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L150-L163` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L58) · [Before (L150-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L150-L163)

```diff
-       e: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "meshBlendTagFragmentOutput",
-       HO = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56311: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
+       d: () => Ye
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L165-L168` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L60-L63) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L165-L168)

```diff
-     var TO = MO(43051);
-     const SO = "meshUboDeclaration",
-       HO = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L174` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L69) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L174)

```diff
-   56410: (OO, DO, MO) => {
+   55745: (ee, Pe, Ne) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L178-L181` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L73-L76) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L178-L181)

```diff
-     var TO = MO(43051);
-     const SO = "objectIdFunctions",
-       HO = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L187-L214` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L82) · [Before (L187-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L187-L214)

```diff
-   56415: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     MO(56410);
-     const SO = "prePassDeclaration",
-       HO = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56303: (OO, DO, MO) => {
-     MO.d(DO, {
- ... (12 more removed lines; see GitHub link above)
+   68491: (ee, Pe, Ne) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L216-L372` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/396.js#L84-L97) · [Before (L216-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/396.js#L216-L372)

```diff
-       defaultPixelShaderWGSL: () => eD
-     });
-     var TO = MO(43051),
-       SO = MO(56303),
-       HO = MO(56311),
-       IO = MO(56319),
-       uO = MO(56410),
-       kO = MO(56415);
-     const aO = "oitDeclaration",
-       QO = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[aO] || (TO.e.IncludesShadersStoreWGSL[aO] = QO);
-     const LO = {
-       name: aO,
-       shader: QO
-     };
-     var gO = MO(56341),
- ... (141 more removed lines; see GitHub link above)
+       skyVertexShader: () => Le
+     });
+     var Me = Ne(42965),
+       qe = Ne(55711),
+       ye = Ne(55696),
+       Ye = Ne(55704),
+       te = Ne(55732),
+       le = Ne(55745),
+       se = Ne(55736);
+     const Qe = "skyVertexShader",
+       xe = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     Me.e.ShadersStore[Qe] || (Me.e.ShadersStore[Qe] = xe);
+     const Re = [qe.d, ye.d, Ye.d, te.e, le.e, se.e];
+     for (const me of Re) Me.e.IncludesShadersStore[me.name] || (Me.e.IncludesShadersStore[me.name] = me.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/397.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/397.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L4)

```diff
-   56437: (OO, DO, MO) => {
+   55797: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L10-L11)

```diff
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L17)

```diff
-   56427: (OO, DO, MO) => {
+   55783: (ee, Pe, Ne) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L19)

```diff
-       d: () => IO
+       c: () => Ye
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L21)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L23-L24)

```diff
-       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L30)

```diff
-   56447: (OO, DO, MO) => {
+   55802: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L32)

```diff
-       e: () => IO
+       b: () => Ye
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L34)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L36-L37)

```diff
-       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L43)

```diff
-   56432: (OO, DO, MO) => {
+   55791: (ee, Pe, Ne) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L45)

```diff
-       e: () => IO
+       d: () => Ye
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L47)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L49-L50)

```diff
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L56-L58)

```diff
-   56322: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
+   56005: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       colorPixelShader: () => xe
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L60-L189` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/397.js#L60-L69) · [Before (L60-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/397.js#L60-L189)

```diff
-     var TO = MO(43051);
-     const SO = "helperFunctions",
-       HO = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56417: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "imageProcessingDeclaration",
-       HO = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
- ... (114 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55783),
+       ye = Ne(55791),
+       Ye = Ne(55797),
+       te = Ne(55802);
+     const le = "colorPixelShader",
+       se = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     Me.e.ShadersStore[le] || (Me.e.ShadersStore[le] = se);
+     const Qe = [qe.c, ye.d, Ye.b, te.b];
+     for (const Re of Qe) Me.e.IncludesShadersStore[Re.name] || (Me.e.IncludesShadersStore[Re.name] = Re.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/398.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/398.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384)

#### 1. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L4)

```diff
-   56437: (OO, DO, MO) => {
+   55877: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55837: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L10` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L21-L23) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L17` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L17)

```diff
-   56427: (OO, DO, MO) => {
+   55833: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L21-L23` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L34-L36) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragmentDeclaration",
-       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L30` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L43) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L30)

```diff
-   56447: (OO, DO, MO) => {
+   55870: (ee, Pe, Ne) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L32` → after: `L45-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L45-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L45-L84) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L32)

```diff
-       e: () => IO
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55885: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L34-L36` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L86-L89) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragment",
-       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     var Me = Ne(42965);
+     Ne(55813), Ne(55816);
+     const qe = "defaultUboDeclaration",
+       ye = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L43` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L96-L109) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L43)

```diff
-   56432: (OO, DO, MO) => {
+   55888: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "fogVertex",
+       ye = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55853: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L47-L49` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L113-L115) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragmentDeclaration",
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L56` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L122) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L56)

```diff
-   56322: (OO, DO, MO) => {
+   55824: (ee, Pe, Ne) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L60` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L126) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L60)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L69` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L135) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L69)

```diff
-   56357: (OO, DO, MO) => {
+   55845: (ee, Pe, Ne) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L73` → after: `L139-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L139-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L139-L165) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L73)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "instancesDeclaration",
+       ye = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55861: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "instancesVertex",
+       ye = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L82` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L174) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L82)

```diff
-   56439: (OO, DO, MO) => {
+   55898: (ee, Pe, Ne) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L86-L88` → after: `L178-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L178-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L178-L232) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L86-L88)

```diff
-     var TO = MO(43051);
-     const SO = "logDepthFragment",
-       HO = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55847: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "mainUVVaryingDeclaration",
+       ye = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+ ... (39 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L95` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L239) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L95)

```diff
-   68957: (OO, DO, MO) => {
+   55809: (ee, Pe, Ne) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L97` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L241) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L97)

```diff
-       skyPixelShaderWGSL: () => XO
+       defaultVertexShaderWGSL: () => jP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L99-L108` → after: `L243-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L243-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L243-L267) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L99-L108)

```diff
-     var TO = MO(43051),
-       SO = MO(56427),
-       HO = MO(56357),
-       IO = MO(56432),
-       uO = MO(56322),
-       kO = MO(56437),
-       aO = MO(56439),
-       QO = MO(56447);
-     const LO = "imageProcessingCompatibility",
-       gO = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
+     var Me = Ne(42965),
+       qe = Ne(55813),
+       ye = Ne(55816),
+       Ye = Ne(55821);
+     const te = "uvAttributeDeclaration",
+       le = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[te] || (Me.e.IncludesShadersStoreWGSL[te] = le);
+     const se = {
+       name: te,
+       shader: le
+     };
+     var Qe = Ne(55824),
+       xe = Ne(55833),
+       Re = Ne(55837),
+       Le = Ne(55845);
+     const me = "prePassVertexDeclaration",
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L114-L115` → after: `L273-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L273-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L273-L382) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L114-L115)

```diff
-       EO = "skyPixelShader",
-       PO = "varying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;unif … [truncated]
+       Fe = "bumpVertexDeclaration",
+       Se = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[Fe] || (Me.e.IncludesShadersStoreWGSL[Fe] = Se);
+     const Ze = {
+       name: Fe,
+       shader: Se
+     };
+     var je = Ne(55849),
+       Ke = Ne(55853);
+     const ze = "lightVxFragmentDeclaration",
+       We = "#ifdef LIGHT{X}\nuniform vLightData{X}: vec4f;uniform vLightDiffuse{X}: vec4f;\n#ifdef SPECULARTERM\nuniform vLightSpecular{X}: vec4f;\n#else\nvar vLightSpecular{X}: vec4f= vec4f(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform lightMatrix{X}: mat4x4f[SHAD … [truncated]
+     Me.e.IncludesShadersStoreWGSL[ze] || (Me.e.IncludesShadersStoreWGSL[ze] = We);
+     const ke = {
+         name: ze,
+         shader: We
+       },
+ ... (94 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L117` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/398.js#L384) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/398.js#L117)

```diff
-     const xO = [SO.d, HO.c, IO.e, uO.c, kO.b, aO.e, QO.e, zO];
+     const ZP = [qe.c, ye.d, Ye.d, se, Qe.c, xe.d, Re.b, Le.c, ue, He.c, Ve, Ze, je.b, Ke.e, ke, ve, ne, Ee, Te.e, Ge, Ce, ie, ae, be.e, eP.d, PP.d, qP, tP, QP, LP, mP.b, hP.b, XP, dP.c, VP.e];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/399.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/399.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L4)

```diff
-   56322: (OO, DO, MO) => {
+   55954: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55943: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L8` → after: `L21-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L21-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L21-L74) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragmentDeclaration",
+       ye = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55821: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     Ne(55813), Ne(55816);
+     const qe = "defaultUboDeclaration",
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L17` → after: `L83-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L83-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L83-L214) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L17)

```diff
-   67201: (OO, DO, MO) => {
+   55925: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "imageProcessingDeclaration",
+       ye = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55934: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+ ... (116 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L19` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L216) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => kO
+       defaultPixelShaderWGSL: () => kP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L21-L24` → after: `L218-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L218-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L218-L369) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L21-L24)

```diff
-     var TO = MO(43051),
-       SO = MO(56322);
-     const HO = "rgbdDecodePixelShader",
-       IO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     var Me = Ne(42965),
+       qe = Ne(55813),
+       ye = Ne(55816),
+       Ye = Ne(55821),
+       te = Ne(55910),
+       le = Ne(55917);
+     const se = "oitDeclaration",
+       Qe = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[se] || (Me.e.IncludesShadersStoreWGSL[se] = Qe);
+     const xe = {
+       name: se,
+       shader: Qe
+     };
+     var Re = Ne(55847),
+       Le = Ne(55824);
+     const me = "lightUboDeclaration",
+ ... (136 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L26` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/399.js#L371) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/399.js#L26)

```diff
-     const uO = [SO.c];
+     const WP = [qe.c, ye.d, Ye.d, te.e, le.b, xe, Re.c, Le.c, ue, de, Se, Ke, ke, ve, ne, Ee, ge, Ge.b, re.b, fe, Oe, be, eP.c, PP.e, NP.b, MP.d, YP, sP, RP, hP, XP, dP.c, VP.c, FP.d, jP];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/400.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/400.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L4)

```diff
-   56322: (OO, DO, MO) => {
+   55954: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55943: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L8` → after: `L21-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L21-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L21-L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragmentDeclaration",
+       ye = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55965: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "fogFragment",
+       ye = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L17` → after: `L69-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L69-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L69-L161) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L17)

```diff
-   67223: (OO, DO, MO) => {
+   55925: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "imageProcessingDeclaration",
+       ye = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55934: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L19` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L163) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => kO
+       particlesPixelShaderWGSL: () => Se
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L21-L24` → after: `L165-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L165-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L165-L186) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L21-L24)

```diff
-     var TO = MO(43051),
-       SO = MO(56322);
-     const HO = "rgbdEncodePixelShader",
-       IO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     var Me = Ne(42965),
+       qe = Ne(55910),
+       ye = Ne(55917),
+       Ye = Ne(55943),
+       te = Ne(55925),
+       le = Ne(55859),
+       se = Ne(55824),
+       Qe = Ne(55934),
+       xe = Ne(55949),
+       Re = Ne(55954),
+       Le = Ne(55958),
+       me = Ne(55965),
+       he = Ne(55970);
+     const ue = "geometryRenderingFragment",
+       He = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     Me.e.IncludesShadersStoreWGSL[ue] || (Me.e.IncludesShadersStoreWGSL[ue] = He);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L26` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/400.js#L188) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/400.js#L26)

```diff
-     const uO = [SO.c];
+     const Fe = [qe.e, ye.b, Ye.c, te.b, le.e, se.c, Qe.b, xe.b, Re.d, Le.c, me.c, he.d, Xe];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/401.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/401.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L4)

```diff
-   56372: (OO, DO, MO) => {
+   55954: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimation",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L17)

```diff
-   56334: (OO, DO, MO) => {
+   55943: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L19)

```diff
-       e: () => IO
+       c: () => Ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimationDeclaration",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragmentDeclaration",
+       ye = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L30)

```diff
-   56330: (OO, DO, MO) => {
+   55965: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L32)

```diff
-       d: () => IO
+       c: () => Ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "bonesDeclaration",
-       HO = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragment",
+       ye = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L43)

```diff
-   56366: (OO, DO, MO) => {
+   55949: (ee, Pe, Ne) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L45)

```diff
-       c: () => IO
+       b: () => Ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "bonesVertex",
-       HO = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragmentDeclaration",
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L56)

```diff
-   56374: (OO, DO, MO) => {
+   55824: (ee, Pe, Ne) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L58)

```diff
-       b: () => IO
+       c: () => Ye
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L60-L62)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L69)

```diff
-   56350: (OO, DO, MO) => {
+   55859: (ee, Pe, Ne) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L71)

```diff
-       c: () => IO
+       e: () => Ye
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L73-L75)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L82)

```diff
-   56381: (OO, DO, MO) => {
+   55958: (ee, Pe, Ne) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L84)

```diff
-       e: () => IO
+       c: () => Ye
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L86-L88)

```diff
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "logDepthFragment",
+       ye = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L95-L97)

```diff
-   56353: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
+   68509: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       skyPixelShaderWGSL: () => He
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L99-L101` → after: `L99-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L99-L108) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L99-L101)

```diff
-     var TO = MO(43051);
-     const SO = "fogVertexDeclaration",
-       HO = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     var Me = Ne(42965),
+       qe = Ne(55943),
+       ye = Ne(55859),
+       Ye = Ne(55949),
+       te = Ne(55824),
+       le = Ne(55954),
+       se = Ne(55958),
+       Qe = Ne(55965);
+     const xe = "imageProcessingCompatibility",
+       Re = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L104-L164` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L111-L115) · [Before (L104-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L104-L164)

```diff
-       name: SO,
-       shader: HO
-     }
-   },
-   56336: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "instancesDeclaration",
-       HO = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
- ... (45 more removed lines; see GitHub link above)
+         name: xe,
+         shader: Re
+       },
+       me = "skyPixelShader",
+       he = "varying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;unif … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L166` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/401.js#L117) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/401.js#L166)

```diff
-     const XO = [SO.d, HO.e, IO.c, uO.b, kO.c, aO.d, QO.c, LO.d, gO.b, zO.e, EO.d];
+     const ue = [qe.c, ye.e, Ye.b, te.c, le.d, se.c, Qe.c, Le];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/402.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/402.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L4)

```diff
-   56374: (OO, DO, MO) => {
+   55824: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L6)

```diff
-       b: () => IO
+       c: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L17-L19)

```diff
-   56350: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
+   66621: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdDecodePixelShaderWGSL: () => le
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L21-L94)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56381: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55824);
+     const ye = "rgbdDecodePixelShader",
+       Ye = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/402.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/402.js#L96)

```diff
-     const gO = [SO.c, HO.b, IO.c, uO.b, kO.e, aO.e];
+     const te = [qe.c];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/403.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/403.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959)

#### 1. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L4)

```diff
-   56374: (OO, DO, MO) => {
+   55824: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L6)

```diff
-       b: () => IO
+       c: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertex",
-       HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L17-L19)

```diff
-   56350: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
+   66660: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdEncodePixelShaderWGSL: () => le
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L21-L94)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneVertexDeclaration",
-       HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56381: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "fogVertex",
-       HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55824);
+     const ye = "rgbdEncodePixelShader",
+       Ye = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/403.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/403.js#L96)

```diff
-     const gO = [SO.c, HO.c, IO.b, uO.b, kO.e, aO.e];
+     const te = [qe.c];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/404.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/404.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915)

#### 1. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L4)

```diff
-   56437: (OO, DO, MO) => {
+   55877: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L6)

```diff
-       b: () => IO
+       d: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L17)

```diff
-   56427: (OO, DO, MO) => {
+   55837: (ee, Pe, Ne) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L19)

```diff
-       d: () => IO
+       b: () => Ye
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L21-L23)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragmentDeclaration",
-       HO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L30)

```diff
-   56447: (OO, DO, MO) => {
+   55833: (ee, Pe, Ne) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L32)

```diff
-       e: () => IO
+       d: () => Ye
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L34-L36)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragment",
-       HO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L43)

```diff
-   56432: (OO, DO, MO) => {
+   55870: (ee, Pe, Ne) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L45)

```diff
-       e: () => IO
+       d: () => Ye
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L47-L49)

```diff
-     var TO = MO(43051);
-     const SO = "fogFragmentDeclaration",
-       HO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L56)

```diff
-   56464: (OO, DO, MO) => {
+   55885: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55849: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+ ... (76 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L58)

```diff
-       colorPixelShaderWGSL: () => LO
+       colorVertexShaderWGSL: () => Xe
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L60-L66` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L151-L164) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L60-L66)

```diff
-     var TO = MO(43051),
-       SO = MO(56427),
-       HO = MO(56432),
-       IO = MO(56437),
-       uO = MO(56447);
-     const kO = "colorPixelShader",
-       aO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     var Me = Ne(42965),
+       qe = Ne(55833),
+       ye = Ne(55837),
+       Ye = Ne(55849),
+       te = Ne(55853),
+       le = Ne(55845),
+       se = Ne(55861),
+       Qe = Ne(55870),
+       xe = Ne(55877),
+       Re = Ne(55885),
+       Le = Ne(55888),
+       me = Ne(55891);
+     const he = "colorVertexShader",
+       ue = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L68` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/404.js#L166) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/404.js#L68)

```diff
-     const QO = [SO.d, HO.e, IO.b, uO.e];
+     const He = [qe.d, ye.b, Ye.b, te.e, le.c, se.e, Qe.d, xe.d, Re.b, Le.b, me.c];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/405.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/405.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/405.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/405.js#L4-L6)

```diff
-   56453: (OO, DO, MO) => {
-     function TO(OO) {
-       return Math.floor(OO / 8)
+   55885: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/405.js#L16-L27) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/405.js#L8-L10)

```diff
- 
-     function SO(OO) {
-       return 1 << OO % 8
+   },
+   55849: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/405.js#L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/405.js#L13)

```diff
-       OptimizeIndices: () => IO
+       b: () => Ye
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/405.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/405.js#L15-L30)

```diff
-     class HO {
-       constructor(OO) {
-         this.size = OO, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(OO) {
-         if (OO >= this.size) throw new RangeError("Bit index out of range");
-         const DO = TO(OO),
-           MO = SO(OO);
-         return 0 !== (this._byteArray[DO] & MO)
-       }
-       set(OO, DO) {
-         if (OO >= this.size) throw new RangeError("Bit index out of range");
-         const MO = TO(OO),
-           HO = SO(OO);
-         DO ? this._byteArray[MO] |= HO : this._byteArray[MO] &= ~HO
-       }
+     var Me = Ne(42965);
+     const qe = "fogVertex",
+       ye = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L32-L63` → after: `L42-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L42-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/405.js#L42-L100) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/405.js#L32-L63)

```diff
- 
-     function IO(OO) {
-       const DO = [],
-         MO = OO.length / 3;
-       for (let HO = 0; HO < MO; HO++) DO.push([OO[3 * HO], OO[3 * HO + 1], OO[3 * HO + 2]]);
-       const TO = new Map;
-       for (let HO = 0; HO < DO.length; HO++) {
-         const OO = DO[HO];
-         for (const DO of OO) {
-           let OO = TO.get(DO);
-           OO || TO.set(DO, OO = []), OO.push(HO)
-         }
-       }
-       const SO = new HO(MO),
-         IO = [],
-         uO = OO => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   55853: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55859: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/406.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/406.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222)

#### 1. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L4)

```diff
-   66399: (OO, DO, MO) => {
+   55885: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L8-L243` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L8-L11) · [Before (L8-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L8-L243)

```diff
-     var TO = MO(43336),
-       SO = MO(66401);
-     class HO {
-       constructor(OO, DO) {
-         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = MO, this.JMO = [], this._maxBlockCapacity = DO || 64, this._selectionContent = new TO.e(1024), this._creationFunc = OO
-       }
-       update(OO, DO, MO) {
-         SO.c._CreateBlocks(OO, DO, MO, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       KMO(OO) {
-         for (let DO = 0; DO < this.blocks.length; DO++) {
-           this.blocks[DO].addEntry(OO)
-         }
-       }
-       VMO(OO) {
- ... (220 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L245-L616` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L13-L14) · [Before (L245-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L245-L616)

```diff
-       internalPickerForMesh: void 0
-     };
-     class LO {
-       constructor(OO, DO) {
-         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TO.b;
-         this.origin = OO, this.direction = DO, this.length = MO, this.epsilon = SO
-       }
-       clone() {
-         return new LO(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(OO, DO) {
-         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const TO = LO._TmpVector3[0].EMO(OO.x - MO, OO.y - MO, OO.z - MO),
-           SO = LO._TmpVector3[1].EMO(DO.x + MO, DO.y + MO, DO.z + MO);
-         let HO, IO, uO, kO, aO = 0,
- ... (356 more removed lines; see GitHub link above)
+       name: qe,
+       shader: ye
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L673` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L17) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L673)

```diff
-   66397: (OO, DO, MO) => {
+   55849: (ee, Pe, Ne) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L677-L678` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L21-L28) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L677-L678)

```diff
-     class TO {}
-     TO.AUTOSAMPLERSUFFIX = "Sampler", TO.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", TO.ALPHA_DISABLE = 0, TO.ALPHA_ADD = 1, TO.ALPHA_COMBINE = 2, TO.ALPHA_SUBTRACT = 3, TO.ALPHA_MULTIPLY = 4, TO.ALPHA_MAXIMIZED = 5, TO.ALPHA_ONEONE = 6, TO.ALPHA_PREMULTIPLIED = 7, TO.ALPH … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L680` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L30) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L680)

```diff
-   66355: (OO, DO, MO) => {
+   55888: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L684-L1122` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L34-L40) · [Before (L684-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L684-L1122)

```diff
-     var TO = MO(43223),
-       SO = MO(43227),
-       HO = MO(43183),
-       IO = MO(43505),
-       uO = MO(43477);
-     let kO = (() => {
-       var OO;
-       let DO, MO, kO, aO, QO = IO.e,
-         LO = [];
-       return OO = class extends QO {
-         constructor() {
-           super(...arguments), this._position = (0, TO.m)(this, LO), this._needProjectionMatrixCompute = !0, this._viewMatrix = HO.d.Identity(), this._projectionMatrix = HO.d.Identity()
-         }
-         _setPosition(OO) {
-           this._position = OO
-         }
- ... (423 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "fogVertex",
+       ye = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1125` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L43) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1125)

```diff
-   66412: (OO, DO, MO) => {
+   55853: (ee, Pe, Ne) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1127` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L45) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1127)

```diff
-       c: () => TO.d
+       e: () => Ye
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1129-L1180` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L47-L53) · [Before (L1129-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1129-L1180)

```diff
-     var TO = MO(43673);
-     (0, TO.h)()
-   },
-   66364: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => TO.e
-     });
-     var TO = MO(43682);
-     (0, TO.h)()
-   },
-   66378: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => SO,
-       e: () => HO,
-       i: () => IO,
-       m: () => uO
- ... (36 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1183` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L56) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1183)

```diff
-   66392: (OO, DO, MO) => {
+   55859: (ee, Pe, Ne) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1185` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L58) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1185)

```diff
-       c: () => IO
+       e: () => Ye
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1187-L1230` → after: `L60-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L60-L66) · [Before (L1187-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1187-L1230)

```diff
-     var TO = MO(43183),
-       SO = MO(43201),
-       HO = MO(43326);
-     class IO {
-       constructor() {
-         this.direction1 = new TO.p(0, 1, 0), this.direction2 = new TO.p(0, 1, 0), this.minEmitBox = new TO.p(-.5, -.5, -.5), this.maxEmitBox = new TO.p(.5, .5, .5)
-       }
-       startDirectionFunction(OO, DO, MO, HO) {
-         const IO = (0, SO.s)(this.direction1.x, this.direction2.x),
-           uO = (0, SO.s)(this.direction1.y, this.direction2.y),
-           kO = (0, SO.s)(this.direction1.z, this.direction2.z);
-         if (HO) return DO.x = IO, DO.y = uO, void(DO.z = kO);
-         TO.p.TransformNormalFromFloatsToRef(IO, uO, kO, OO, DO)
-       }
-       startPositionFunction(OO, DO, MO, HO) {
-         const IO = (0, SO.s)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1233` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L69) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1233)

```diff
-   66372: (OO, DO, MO) => {
+   55898: (ee, Pe, Ne) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1235` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L71) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1235)

```diff
-       b: () => tD
+       e: () => Ye
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L1237-L4447` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L73-L79) · [Before (L1237-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L1237-L4447)

```diff
-     var TO = MO(66378),
-       SO = MO(43027),
-       HO = MO(43183),
-       IO = MO(43360),
-       uO = MO(66386),
-       kO = MO(43032),
-       aO = MO(43518),
-       QO = MO(43256),
-       LO = MO(66392),
-       gO = MO(43326),
-       zO = MO(43201);
-     class EO {
-       constructor() {
-         this.direction1 = new HO.p(0, 1, 0), this.direction2 = new HO.p(0, 1, 0)
-       }
-       startDirectionFunction(OO, DO, MO, TO) {
- ... (3195 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4453` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L82) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L4453)

```diff
-   66423: (OO, DO, MO) => {
+   68502: (ee, Pe, Ne) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4455-L4456` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L84) · [Before (L4455-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L4455-L4456)

```diff
-       SkyMaterial: () => wO,
-       _MaxColorValueForRenderTarget: () => pO
+       skyVertexShaderWGSL: () => Le
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4458-L4486` → after: `L86-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/406.js#L86-L100) · [Before (L4458-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/406.js#L4458-L4486)

```diff
-     var TO = MO(43223),
-       SO = MO(43227),
-       HO = MO(43247),
-       IO = MO(43627),
-       uO = MO(43526),
-       kO = MO(43592),
-       aO = MO(66397),
-       QO = MO(45701),
-       LO = MO(43310),
-       gO = MO(43214),
-       zO = MO(43610),
-       EO = MO(43599),
-       PO = MO(43580),
-       xO = MO(43571);
-     class XO extends uO.e {
-       constructor() {
- ... (13 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55859),
+       ye = Ne(55849),
+       Ye = Ne(55853),
+       te = Ne(55885),
+       le = Ne(55898),
+       se = Ne(55888);
+     const Qe = "skyVertexShader",
+       xe = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
+     Me.e.ShadersStoreWGSL[Qe] || (Me.e.ShadersStoreWGSL[Qe] = xe);
+     const Re = [qe.e, ye.b, Ye.e, te.b, le.e, se.b];
+     for (const me of Re) Me.e.IncludesShadersStoreWGSL[me.name] || (Me.e.IncludesShadersStoreWGSL[me.name] = me.shader);
+     const Le = {
+       name: Qe,
+       shader: xe
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/407.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/407.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/407.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/407.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/407.js#L4)

```diff
-   66421: (OO, DO, MO) => {
+   55954: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55943: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/407.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/407.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/407.js#L6)

```diff
-       installImageBitmapTextureLoader: () => aO
+       colorPixelShaderWGSL: () => xe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/407.js` (Changed code · before: `L8-L64` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/407.js#L60-L72) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/407.js#L8-L64)

```diff
-     var TO = MO(43065),
-       SO = MO(43263);
-     (0, SO.u)();
-     var HO = MO(6120);
- 
-     function IO(OO, DO) {
-       if ("string" === typeof OO) {
-         const MO = (0, HO.l)(OO);
-         return MO ? new Blob([(0, HO.e)(MO.base64)], {
-           type: MO.mimeType || DO
-         }) : null
-       }
-       return OO instanceof Blob ? OO : new Blob([OO], {
-         type: DO
-       })
-     }
- ... (41 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55943),
+       ye = Ne(55949),
+       Ye = Ne(55954),
+       te = Ne(55965);
+     const le = "colorPixelShader",
+       se = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     Me.e.ShadersStoreWGSL[le] || (Me.e.ShadersStoreWGSL[le] = se);
+     const Qe = [qe.c, ye.b, Ye.d, te.c];
+     for (const Re of Qe) Me.e.IncludesShadersStoreWGSL[Re.name] || (Me.e.IncludesShadersStoreWGSL[Re.name] = Re.shader);
+     const xe = {
+       name: le,
+       shader: se
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/408.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/408.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L6)

```diff
-   67183: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       WorldCodeAiOutOfUsage: () => AO
+   55974: (ee, Pe, Ne) => {
+     function Me(ee) {
+       return Math.floor(ee / 8)
+     }
+ 
+     function qe(ee) {
+       return 1 << ee % 8
+     }
+     Ne.d(Pe, {
+       OptimizeIndices: () => Ye
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L8-L24` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L15-L17) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L8-L24)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
-       HO = MO.n(SO),
-       IO = MO(1489),
-       uO = MO(1940),
-       kO = MO(2768),
-       aO = MO(1602),
-       QO = MO(1407),
-       LO = MO(1844),
-       gO = MO(55798),
-       zO = MO(55793),
-       EO = MO(1989),
-       PO = MO(1415),
-       xO = MO(4571);
-     const XO = new class {
-       constructor() {
- ... (1 more removed lines; see GitHub link above)
+     class ye {
+       constructor(ee) {
+         this.size = ee, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L26-L43` → after: `L19-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L19-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L19-L42) · [Before (L26-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L26-L43)

```diff
-       async buy(OO, DO) {
-         const MO = await PO.userContextManager.getCurrentUserContext(),
-           TO = this.unanswered.get(MO.whamm),
-           SO = (null === TO || void 0 === TO ? void 0 : TO.gems) === OO && TO.usagePointsPerGem === DO ? TO : {
-             purchaseId: crypto.randomUUID(),
-             gems: OO,
-             usagePointsPerGem: DO
-           };
-         let HO;
-         this.unanswered.set(MO.whamm, SO);
-         try {
-           HO = await EO.d.makeSocialApiRequest("/social/super-bot-xd/top-up", MO, SO, {
-             retries: 2
-           })
-         } catch (IO) {
-           console.warn("AI Helper: a Super Bot.xd top-up got no answer", IO), HO = {
- ... (2 more removed lines; see GitHub link above)
+       get(ee) {
+         if (ee >= this.size) throw new RangeError("Bit index out of range");
+         const Pe = Me(ee),
+           Ne = qe(ee);
+         return 0 !== (this._byteArray[Pe] & Ne)
+       }
+       set(ee, Pe) {
+         if (ee >= this.size) throw new RangeError("Bit index out of range");
+         const Ne = Me(ee),
+           ye = qe(ee);
+         Pe ? this._byteArray[Ne] |= ye : this._byteArray[Ne] &= ~ye
+       }
+     }
+ 
+     function Ye(ee) {
+       const Pe = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L45-L53` → after: `L44-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L44-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L44-L57) · [Before (L45-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L45-L53)

```diff
-         switch ("failed" !== HO.outcome && "unreachable" !== HO.outcome && this.unanswered.get(MO.whamm) === SO && this.unanswered.delete(MO.whamm), HO.outcome) {
-           case "toppedUp": {
-             xO.premiumCurrencyWalletStore.refresh();
-             const OO = await gO.U.refresh({
-               fresh: !0
-             });
-             return {
-               ...HO,
-               usageLeft: null === OO ? null : (0, gO.R)(OO)
+       }
+       const qe = new ye(Ne),
+         Ye = [],
+         te = ee => {
+           const Ne = [ee];
+           for (; Ne.length > 0;) {
+             const ee = Ne.pop();
+             if (!qe.get(ee)) {
+               qe.set(ee, !0), Ye.push(Pe[ee]);
+               for (const ye of Pe[ee]) {
+                 const ee = Me.get(ye);
+                 if (!ee) return;
+                 for (const Pe of ee) qe.get(Pe) || Ne.push(Pe)
+               }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L56-L186` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L60-L63) · [Before (L56-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L56-L186)

```diff
-           case "notEnoughGems":
-             await xO.premiumCurrencyWalletStore.refresh();
-             break;
-           case "rateChanged":
-             await gO.U.refresh({
-               fresh: !0
-             });
-             break;
-           case "failed":
-           case "unreachable":
-             xO.premiumCurrencyWalletStore.refresh(), gO.U.refresh()
-         }
-         return HO
-       }
-     };
-     var pO = MO(55821),
- ... (115 more removed lines; see GitHub link above)
+         };
+       for (let ye = 0; ye < Ne; ye++) qe.get(ye) || te(ye);
+       let le = 0;
+       for (const ye of Ye) ee[le++] = ye[0], ee[le++] = ye[1], ee[le++] = ye[2]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L188-L333` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/408.js#L65) · [Before (L188-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/408.js#L188-L333)

```diff
-     var sO = MO(55856);
-     MO(67189);
- 
-     function AO(OO) {
-       var DO, MO;
-       let {
-         kind: SO,
-         typedGems: zO,
-         onGetHyperRank: EO,
-         onNotEnoughGems: PO,
-         onUseBotXd: xO,
-         onAskChatGpt: wO,
-         onAsk: CO
-       } = OO;
-       const {
-         t: KO
- ... (130 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/409.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/409.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L6` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L235) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L6)

```diff
-   67196: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       WorldCodeAiNotEnoughGems: () => gO
+   65799: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => ye
+     });
+     var Me = Ne(43258),
+       qe = Ne(65808);
+     class ye {
+       constructor(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = Ne, this.hMe = [], this._maxBlockCapacity = Pe || 64, this._selectionContent = new Me.b(1024), this._creationFunc = ee
+       }
+       update(ee, Pe, Ne) {
+         qe.d._CreateBlocks(ee, Pe, Ne, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       ONe(ee) {
+         for (let Pe = 0; Pe < this.blocks.length; Pe++) {
+ ... (216 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L8-L16` → after: `L237-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L237-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/409.js#L237-L490) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/409.js#L8-L16)

```diff
-     var TO = MO(1348),
-       SO = MO.n(TO),
-       HO = MO(1489),
-       IO = MO(4571),
-       uO = MO(1940),
-       kO = MO(1809),
-       aO = MO(4203),
-       QO = (MO(67189), MO(1386));
-     const LO = "\0";
+     var Me = Ne(43117),
+       qe = Ne(43110),
+       ye = Ne(43119),
+       Ye = Ne(43440),
+       te = Ne(43281),
+       le = Ne(42943),
+       se = Ne(43338);
+     const Qe = {
+       internalPickerForMesh: void 0
+     };
+     class xe {
+       constructor(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.d;
+         this.origin = ee, this.direction = Pe, this.length = Ne, this.epsilon = qe
+       }
+ ... (238 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L19-L62` → after: `L493-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L493-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/409.js#L493-L834) · [Before (L19-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/409.js#L19-L62)

```diff
-       let {
-         gems: DO,
-         onCancel: MO,
-         onGetGems: TO
-       } = OO;
-       const {
-         t: gO
-       } = (0, HO.E)(), zO = (0, IO.usePremiumCurrencyBalance)(), EO = gO("superBotXdTopUp:notEnoughCost", {
-         cost: `${LO}cost${LO}`,
-         balance: `${LO}balance${LO}`
-       });
-       return (0, QO.jsx)(kO.h, {
-         className: "WorldCodeAiNotEnoughGems",
-         title: "homePage:premiumCurrencyNotEnough",
-         subtitle: (0, QO.jsx)(QO.Fragment, {
-           children: EO.split(LO).map(((OO, MO) => MO % 2 === 0 ? OO : (0, QO.jsx)(aO.j, {
- ... (28 more removed lines; see GitHub link above)
+       const Pe = ee.getClassName();
+       if ("GreasedLineMesh" === Pe) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const Ne = ee.rawBoundingInfo;
+       return {
+         rawBoundingInfo: Ne,
+         intersectionThreshold: Ne ? Xe(Pe, ee) : 0
+       }
+     }
+ 
+     function Ve(ee, Pe, Ne, Me, qe) {
+       const ye = ee(Ne, Pe.enableDistantPicking);
+       return ye.intersectsSphere(Me.vMe, qe) && ye.intersectsBox(Me.boundingBox, qe) ? ye : null
+     }
+ ... (326 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L67` → after: `L4453-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L4453-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/409.js#L4453-L4814) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/409.js#L67)

```diff
-   67189: () => {}
+   65827: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       SkyMaterial: () => de,
+       _MaxColorValueForRenderTarget: () => Xe
+     });
+     var Me = Ne(43148),
+       qe = Ne(43155),
+       ye = Ne(43177),
+       Ye = Ne(43529),
+       te = Ne(43426),
+       le = Ne(43487),
+       se = Ne(65796),
+       Qe = Ne(45482),
+       xe = Ne(43232),
+       Re = Ne(43137),
+       Le = Ne(43505),
+ ... (346 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/410.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/410.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/410.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/410.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/410.js#L4)

```diff
-   67212: (OO, DO, MO) => {
+   65822: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/410.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/410.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/410.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => IO
+       installImageBitmapTextureLoader: () => se
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/410.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/410.js#L8-L64) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/410.js#L8-L14)

```diff
-     var TO = MO(43051);
-     const SO = "postprocessVertexShader",
-       HO = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     var Me = Ne(42992),
+       qe = Ne(43191);
+     (0, qe.v)();
+     var ye = Ne(6260);
+ 
+     function Ye(ee, Pe) {
+       if ("string" === typeof ee) {
+         const Ne = (0, ye.j)(ee);
+         return Ne ? new Blob([(0, ye.c)(Ne.base64)], {
+           type: Ne.mimeType || Pe
+         }) : null
+       }
+       return ee instanceof Blob ? ee : new Blob([ee], {
+         type: Pe
+       })
+     }
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/411.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/411.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/411.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/411.js#L4)

```diff
-   67217: (OO, DO, MO) => {
+   66605: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/411.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/411.js#L6)

```diff
-       postprocessVertexShader: () => IO
+       WorldCodeAiOutOfUsage: () => Ke
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/411.js#L8-L74) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/411.js#L8-L11)

```diff
-     var TO = MO(43051);
-     const SO = "postprocessVertexShader",
-       HO = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
+     var Me = Ne(64),
+       qe = Ne(1373),
+       ye = Ne.n(qe),
+       Ye = Ne(1535),
+       te = Ne(1974),
+       le = Ne(2842),
+       se = Ne(1658),
+       Qe = Ne(1449),
+       xe = Ne(1874),
+       Re = Ne(55356),
+       Le = Ne(55349),
+       me = Ne(2006),
+       he = Ne(1464),
+       ue = Ne(4620);
+     const He = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L76-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/411.js#L76-L186) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/411.js#L13-L14)

```diff
-       name: SO,
-       shader: HO
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function Ze(ee) {
+       let {
+         title: Pe,
+         typedGems: Ne,
+         usagePointsPerGem: qe,
+         topUp: le,
+         extraButtons: se,
+         onToppedUp: Qe,
+         onNotEnoughGems: xe
+       } = ee;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L188-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/411.js#L188-L333) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/411.js#L16)

```diff
-   }
+     var je = Ne(55397);
+     Ne(66610);
+ 
+     function Ke(ee) {
+       var Pe, Ne;
+       let {
+         kind: qe,
+         typedGems: Le,
+         onGetHyperRank: me,
+         onNotEnoughGems: he,
+         onUseBotXd: ue,
+         onAskChatGpt: de,
+         onAsk: Ve
+       } = ee;
+       const {
+         t: Se
+ ... (130 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/412.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/412.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209)

#### 1. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/412.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/412.js#L4)

```diff
-   67227: (OO, DO, MO) => {
+   66613: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/412.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/412.js#L6)

```diff
-       lod3DPixelShader: () => IO
+       WorldCodeAiNotEnoughGems: () => Re
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/412.js#L8-L64) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/412.js#L8-L14)

```diff
-     var TO = MO(43051);
-     const SO = "lod3DPixelShader",
-       HO = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     var Me = Ne(1373),
+       qe = Ne.n(Me),
+       ye = Ne(1535),
+       Ye = Ne(4620),
+       te = Ne(1974),
+       le = Ne(1838),
+       se = Ne(4217),
+       Qe = (Ne(66610), Ne(1411));
+     const xe = "\0";
+ 
+     function Re(ee) {
+       let {
+         gems: Pe,
+         onCancel: Ne,
+         onGetGems: Me
+       } = ee;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L16` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/412.js#L66-L67) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/412.js#L16)

```diff
-   }
+   },
+   66610: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/413.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/413.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/413.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/413.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/413.js#L4)

```diff
-   67231: (OO, DO, MO) => {
+   66636: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/413.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/413.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/413.js#L6)

```diff
-       lodCubePixelShader: () => IO
+       postprocessVertexShaderWGSL: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/413.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/413.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/413.js#L8-L11)

```diff
-     var TO = MO(43051);
-     const SO = "lodCubePixelShader",
-       HO = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "postprocessVertexShader",
+       ye = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/414.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/414.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/414.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/414.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/414.js#L4)

```diff
-   67234: (OO, DO, MO) => {
+   66644: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/414.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/414.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/414.js#L6)

```diff
-       lodPixelShader: () => IO
+       postprocessVertexShader: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/414.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/414.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/414.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "lodPixelShader",
-       HO = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     var Me = Ne(42965);
+     const qe = "postprocessVertexShader",
+       ye = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/415.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/415.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649)

#### 1. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/415.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/415.js#L4)

```diff
-   67238: (OO, DO, MO) => {
+   66669: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/415.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/415.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => IO
+       lod3DPixelShader: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/415.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/415.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/415.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/415.js#L10-L11)

```diff
-       HO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
+       ye = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/416.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/416.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/416.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/416.js#L4)

```diff
-   67244: (OO, DO, MO) => {
+   66678: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/416.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/416.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => IO
+       lodCubePixelShader: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/416.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/416.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/416.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/416.js#L10-L11)

```diff
-       HO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
+       ye = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/417.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/417.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/417.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/417.js#L4)

```diff
-   67252: (OO, DO, MO) => {
+   66685: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/417.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/417.js#L6)

```diff
-       lodPixelShaderWGSL: () => IO
+       lodPixelShader: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/417.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/417.js#L8)

```diff
-     var TO = MO(43051);
+     var Me = Ne(42965);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/417.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/417.js#L10-L11)

```diff
-       HO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
+       ye = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/418.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/418.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/418.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/418.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/418.js#L4)

```diff
-   67255: (OO, DO, MO) => {
+   66691: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/418.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/418.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/418.js#L6)

```diff
-       passPixelShaderWGSL: () => IO
+       lod3DPixelShaderWGSL: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/418.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/418.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/418.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "passPixelShader",
-       HO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     var Me = Ne(42965);
+     const qe = "lod3DPixelShader",
+       ye = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/419.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/419.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/419.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/419.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/419.js#L4)

```diff
-   67261: (OO, DO, MO) => {
+   66694: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/419.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ecR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/419.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/419.js#L6)

```diff
-       passPixelShader: () => IO
+       lodCubePixelShaderWGSL: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/419.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/419.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/419.js#L8-L11)

```diff
-     var TO = MO(43051);
-     const SO = "passPixelShader",
-       HO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "lodCubePixelShader",
+       ye = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/420.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/420.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/420.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/420.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/420.js#L4)

```diff
-   67267: (OO, DO, MO) => {
+   66703: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/420.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/420.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/420.js#L6)

```diff
-       passCubePixelShaderWGSL: () => IO
+       lodPixelShaderWGSL: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/420.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/420.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/420.js#L8-L10)

```diff
-     var TO = MO(43051);
-     const SO = "passCubePixelShader",
-       HO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     var Me = Ne(42965);
+     const qe = "lodPixelShader",
+       ye = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/421.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/421.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/421.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/421.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/421.js#L4)

```diff
-   67272: (OO, DO, MO) => {
+   66712: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/421.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/421.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/421.js#L6)

```diff
-       passCubePixelShader: () => IO
+       passPixelShaderWGSL: () => Ye
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/421.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/421.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/421.js#L8-L11)

```diff
-     var TO = MO(43051);
-     const SO = "passCubePixelShader",
-       HO = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
+     var Me = Ne(42965);
+     const qe = "passPixelShader",
+       ye = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/422.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   67288: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   66714: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       passPixelShader: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "passPixelShader",
+       ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/423.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   67291: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   66721: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       passCubePixelShaderWGSL: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "passCubePixelShader",
+       ye = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/424.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   67296: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   66728: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       passCubePixelShader: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "passCubePixelShader",
+       ye = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/425.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820)

#### 1. `bundles/preprod.bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   67304: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   66752: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/426.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830)

#### 1. `bundles/preprod.bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   67311: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   66756: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/427.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   67320: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   66763: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/428.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   67324: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   66770: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/429.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   67331: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   66779: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/430.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   67335: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   66785: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/431.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   67343: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   66794: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/432.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314)

#### 1. `bundles/preprod.bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   67350: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   66799: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/433.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   67358: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   66808: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/434.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155)

#### 1. `bundles/preprod.bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   67363: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   66812: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/435.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   67366: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66816: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/436.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   67370: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   66819: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/437.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   67375: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   66828: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/438.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de)

#### 1. `bundles/preprod.bloxd.io/chunks/js/438.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5)

```diff
-   67379: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   66832: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/439.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/439.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5)

```diff
-   67385: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   66837: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/440.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/440.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5)

```diff
-   67391: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   66842: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/441.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/441.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5)

```diff
-   67397: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66851: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/442.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/442.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5)

```diff
-   67400: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66858: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/443.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/443.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5)

```diff
-   67405: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   66860: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/444.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/444.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5)

```diff
-   67412: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   66869: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/445.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809)

#### 1. `bundles/preprod.bloxd.io/chunks/js/445.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5)

```diff
-   67420: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   66878: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/446.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/446.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5)

```diff
-   67425: OO => {
-     OO.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   66881: ee => {
+     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```
