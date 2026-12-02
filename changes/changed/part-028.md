# Changed — Bundle Modifications Report (Part 028 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `28 / 83` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 9. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L48` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L74) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L48)

```diff
-     var tV = PV(43189);
+     var qU = yU(43243);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L50-L51` → after: `L76-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L76-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L76-L90) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L50-L51)

```diff
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56517: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "objectIdFunctions",
+       DU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L57` → after: `L96-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L96-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L96-L122) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L57)

```diff
-   55950: (VV, XV, PV) => {
+   67261: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrDielectricReflectance",
+       DU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67270: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L61` → after: `L126-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L126-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L126-L243) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L61)

```diff
-     var tV = PV(43189);
+     var qU = yU(43243);
+     const RU = "openpbrIblFunctions",
+       DU = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67287: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrSubsurfaceLayerData",
+       DU = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+ ... (102 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L63-L64` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L245-L246) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L63-L64)

```diff
-       fV = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+       DU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L70` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L252) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L70)

```diff
-   55946: (VV, XV, PV) => {
+   67343: (UU, oU, yU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L72-L91` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L254-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L254-L261) · [Before (L72-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L72-L91)

```diff
-       defaultVertexShaderWGSL: () => NV
-     });
-     var tV = PV(43189),
-       pV = PV(55950),
-       fV = PV(55957),
-       IV = PV(55964),
-       SV = PV(55970),
-       gV = PV(55979),
-       jV = PV(55982),
-       ZV = PV(55986),
-       cV = PV(55989),
-       bV = PV(55997),
-       kV = PV(56001),
-       LV = PV(56008),
-       TV = PV(56015),
-       wV = PV(56021),
- ... (4 more removed lines; see GitHub link above)
+       geometryPixelShader: () => QU
+     });
+     var qU = yU(43243),
+       RU = yU(56517),
+       DU = yU(56605);
+     const VU = "mrtFragmentDeclaration",
+       kU = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     qU.c.IncludesShadersStore[VU] || (qU.c.IncludesShadersStore[VU] = kU);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L96-L120` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L266-L287) · [Before (L96-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L96-L120)

```diff
-     var UV = PV(56031),
-       CV = PV(56035),
-       lV = PV(56043),
-       EV = PV(56048),
-       OV = PV(56055),
-       FV = PV(56060),
-       KV = PV(56069),
-       rV = PV(56077),
-       WV = PV(56085),
-       dV = PV(56092),
-       aV = PV(56097),
-       iV = PV(56101),
-       zV = PV(56105),
-       uV = PV(56110),
-       vV = PV(56116),
-       DV = PV(56125),
- ... (9 more removed lines; see GitHub link above)
+     var ZU = yU(56591),
+       nU = yU(56563),
+       TU = yU(56597),
+       hU = yU(56342),
+       PU = yU(67054),
+       pU = yU(67256),
+       mU = yU(56318),
+       CU = yU(67030),
+       wU = yU(67261),
+       KU = yU(67100),
+       FU = yU(56568),
+       eU = yU(67270),
+       lU = yU(67276),
+       sU = yU(56616),
+       rU = yU(56619),
+       aU = yU(67287),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4-L8` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/670.js#L4-L112) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/670.js#L4-L8)

```diff
-   55989: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
+   56460: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56353: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L10-L21` → after: `L114-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L114-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/670.js#L114-L125) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/670.js#L10-L21)

```diff
-       fV = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56085: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
+       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56452: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L23-L47` → after: `L127-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L127-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/670.js#L127-L190) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/670.js#L23-L47)

```diff
-       fV = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55957: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "meshUboDeclaration",
-       fV = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
- ... (9 more removed lines; see GitHub link above)
+       DU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56443: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "morphTargetsVertex",
+       DU = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L49-L56` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/670.js#L192-L199) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/670.js#L49-L56)

```diff
-       fV = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66444: (VV, XV, PV) => {
+       DU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67341: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L58-L69` → after: `L201-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L201-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/670.js#L201-L237) · [Before (L58-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/670.js#L58-L69)

```diff
-       greasedLineVertexShaderWGSL: () => cV
-     });
-     var tV = PV(43189),
-       pV = PV(55989),
-       fV = PV(55950),
-       IV = PV(55957),
-       SV = PV(56085);
-     const gV = "greasedLineVertexShader",
-       jV = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
-     tV.d.ShadersStoreWGSL[gV] || (tV.d.ShadersStoreWGSL[gV] = jV);
-     const ZV = [pV.e, fV.e, IV.b, SV.b];
-     for (const bV of ZV) tV.d.IncludesShadersStoreWGSL[bV.name] || (tV.d.IncludesShadersStoreWGSL[bV.name] = bV.shader);
+       geometryVertexShader: () => YU
+     });
+     var qU = yU(43243),
+       RU = yU(56349),
+       DU = yU(56353),
+       VU = yU(56415),
+       kU = yU(56423),
+       MU = yU(56356);
+     const ZU = "geometryVertexDeclaration",
+       nU = "uniform mat4 viewProjection;uniform mat4 view;";
+     qU.c.IncludesShadersStore[ZU] || (qU.c.IncludesShadersStore[ZU] = nU);
+     const TU = {
+       name: ZU,
+       shader: nU
+     };
+     var hU = yU(56318);
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L4)

```diff
-   55964: (VV, XV, PV) => {
+   56327: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L9)

```diff
-     var tV = PV(43189);
-     PV(55950), PV(55957);
+     var qU = yU(43243);
+     yU(56318), yU(56325);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L11-L12)

```diff
-       fV = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L18-L33` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L18-L20) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L18-L33)

```diff
-   55979: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55950: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
+   56509: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultPixelShader: () => fU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L35-L38` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L22-L26) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L35-L38)

```diff
-     var tV = PV(43189);
-     const pV = "sceneUboDeclaration",
-       fV = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243),
+       RU = yU(56511);
+     const DU = "defaultFragmentDeclaration",
+       VU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L42-L69` → after: `L30-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L30-L45) · [Before (L42-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L42-L69)

```diff
-     }
-   },
-   56150: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       defaultPixelShaderWGSL: () => HV
-     });
-     var tV = PV(43189),
-       pV = PV(55950),
-       fV = PV(55957),
-       IV = PV(55964),
-       SV = PV(56154),
-       gV = PV(56161),
-       jV = PV(56170),
-       ZV = PV(56001),
-       cV = PV(55979),
-       bV = PV(56175),
- ... (12 more removed lines; see GitHub link above)
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(56327),
+       TU = yU(56517),
+       hU = yU(56526),
+       PU = yU(56529),
+       pU = yU(56367),
+       mU = yU(56342),
+       CU = yU(56531),
+       wU = yU(56538),
+       KU = yU(56542),
+       FU = yU(56548);
+     const eU = "lightsFragmentFunctions",
+       lU = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
+     qU.c.IncludesShadersStore[eU] || (qU.c.IncludesShadersStore[eU] = lU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L74-L75` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L50-L51) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L74-L75)

```diff
-     var UV = PV(56191),
-       CV = PV(56194);
+     var rU = yU(56554),
+       aU = yU(56563);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L77-L78` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L53-L54) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L77-L78)

```diff
-       EV = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[lV] || (tV.d.IncludesShadersStoreWGSL[lV] = EV);
+       JU = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     qU.c.IncludesShadersStore[OU] || (qU.c.IncludesShadersStore[OU] = JU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L83-L94` → after: `L59-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L59-L70) · [Before (L83-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L83-L94)

```diff
-     var FV = PV(56199),
-       KV = PV(56207),
-       rV = PV(56212),
-       WV = PV(56215),
-       dV = PV(56223),
-       aV = PV(56230),
-       iV = PV(56235),
-       zV = PV(56048),
-       uV = PV(56241),
-       vV = PV(56246),
-       DV = PV(56251),
-       BV = PV(56255);
+     var YU = yU(56568),
+       QU = yU(56574),
+       AU = yU(56583),
+       HU = yU(56589),
+       bU = yU(56591),
+       xU = yU(56597),
+       NU = yU(56605),
+       zU = yU(56429),
+       vU = yU(56608),
+       tU = yU(56616),
+       gU = yU(56619),
+       LU = yU(56624);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L96-L97` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L72-L73) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L96-L97)

```diff
-       oV = "#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpa … [truncated]
-     tV.d.IncludesShadersStoreWGSL[QV] || (tV.d.IncludesShadersStoreWGSL[QV] = oV);
+       BU = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
+     qU.c.IncludesShadersStore[IU] || (qU.c.IncludesShadersStore[IU] = BU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L102-L107` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L78-L82) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L102-L107)

```diff
-     var qV = PV(56263),
-       GV = PV(56268),
-       JV = PV(56275),
-       NV = PV(56282),
-       RV = PV(56285),
-       MV = PV(56291);
+     var SU = yU(56627),
+       dU = yU(56630),
+       uU = yU(56635),
+       XU = yU(56641),
+       EU = yU(56645);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L109-L112` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/671.js#L84-L87) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/671.js#L109-L112)

```diff
-       yV = "#include<defaultUboDeclaration>\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && … [truncated]
-     tV.d.ShadersStoreWGSL[AV] || (tV.d.ShadersStoreWGSL[AV] = yV);
-     const xV = [pV.e, fV.b, IV.e, SV.e, gV.d, jV.e, ZV.e, cV.b, bV.b, kV.c, LV.e, nV, YV, UV.b, CV.b, OV, FV.b, KV.b, rV.c, WV.b, dV.c, aV.b, iV.e, zV.e, uV.d, vV.e, DV.b, BV.d, hV, qV.b, GV.d, JV.d, NV.c, RV.b, MV.b];
-     for (const mV of xV) tV.d.IncludesShadersStoreWGSL[mV.name] || (tV.d.IncludesShadersStoreWGSL[mV.name] = mV.shader);
+       cU = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
+     qU.c.ShadersStore[WU] || (qU.c.ShadersStore[WU] = cU);
+     const iU = [RU.b, kU, MU.e, ZU.c, nU.e, TU.c, hU.b, PU.c, pU.c, mU.d, CU.e, wU.e, KU.d, FU.e, sU, rU.b, aU.c, GU, YU.b, QU.d, AU.e, HU.c, bU.b, xU.e, NU.e, zU.e, vU.c, tU.b, gU.e, LU.b, jU, SU.c, dU.e, uU.b, XU.d, EU.c];
+     for (const Uo of iU) qU.c.IncludesShadersStore[Uo.name] || (qU.c.IncludesShadersStore[Uo.name] = Uo.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   55979: (VV, XV, PV) => {
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L17)

```diff
-   66228: (VV, XV, PV) => {
+   56605: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "pbrBRDFFunctions",
-       fV = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L30` → after: `L30-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L30-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L30-L82) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L30)

```diff
-   55950: (VV, XV, PV) => {
+   56641: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56608: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L34-L37` → after: `L86-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L86-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/672.js#L86-L142) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/672.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "sceneUboDeclaration",
-       fV = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "imageProcessingFunctions",
+       DU = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56429: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L4)

```diff
-   56097: (VV, XV, PV) => {
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L6)

```diff
-       c: () => IV
+       b: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L17)

```diff
-   55986: (VV, XV, PV) => {
+   56605: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L19)

```diff
-       b: () => IV
+       e: () => VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L30)

```diff
-   55982: (VV, XV, PV) => {
+   56641: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L32)

```diff
-       e: () => IV
+       d: () => VU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L43)

```diff
-   56092: (VV, XV, PV) => {
+   56608: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "bonesVertex",
-       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogFragmentDeclaration",
+       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L56)

```diff
-   56116: (VV, XV, PV) => {
+   56342: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L58)

```diff
-       e: () => IV
+       d: () => VU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L60-L63)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L69)

```diff
-   56125: (VV, XV, PV) => {
+   56429: (UU, oU, yU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L73-L76)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L82)

```diff
-   56021: (VV, XV, PV) => {
+   56635: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L84)

```diff
-       e: () => IV
+       b: () => VU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L86-L89)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "logDepthFragment",
+       DU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L95-L97)

```diff
-   66230: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   66840: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       skyPixelShader: () => wU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L99-L102` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L99-L109) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L99-L102)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243),
+       RU = yU(56605),
+       DU = yU(56429),
+       VU = yU(56608),
+       kU = yU(56342),
+       MU = yU(56616),
+       ZU = yU(56635),
+       nU = yU(56641);
+     const TU = "imageProcessingCompatibility",
+       hU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     qU.c.IncludesShadersStore[TU] || (qU.c.IncludesShadersStore[TU] = hU);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L104-L223` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/673.js#L111-L118) · [Before (L104-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/673.js#L104-L223)

```diff
-       name: pV,
-       shader: fV
-     }
-   },
-   55989: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "instancesDeclaration",
-       fV = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
- ... (104 more removed lines; see GitHub link above)
+         name: TU,
+         shader: hU
+       },
+       pU = "skyPixelShader",
+       mU = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     qU.c.ShadersStore[pU] || (qU.c.ShadersStore[pU] = mU);
+     const CU = [RU.e, DU.e, VU.c, kU.d, MU.b, ZU.b, nU.d, PU];
+     for (const KU of CU) qU.c.IncludesShadersStore[KU.name] || (qU.c.IncludesShadersStore[KU.name] = KU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   56097: (VV, XV, PV) => {
+   56342: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/674.js#L6)

```diff
-       c: () => IV
+       d: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/674.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/674.js#L17-L19)

```diff
-   55986: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
+   66903: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdDecodePixelShader: () => MU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L21-L375` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/674.js#L21-L27) · [Before (L21-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/674.js#L21-L375)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55982: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (339 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56342);
+     const DU = "rgbdDecodePixelShader",
+       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
+     const kU = [RU.d];
+     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4-L238` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/675.js#L4) · [Before (L4-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/675.js#L4-L238)

```diff
-   56246: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56235: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
- ... (219 more removed lines; see GitHub link above)
+   56342: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L242-L246` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L11) · [Before (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/675.js#L242-L246)

```diff
-     var tV = PV(43189);
-     PV(56154);
-     const pV = "prePassDeclaration",
-       fV = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L252-L293` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/675.js#L17-L19) · [Before (L252-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/675.js#L252-L293)

```diff
-   56199: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "reflectionFunction",
-       fV = "fn computeFixedEquirectangularCoords(worldPos: vec4f,worldNormal: vec3f,direction: vec3f)->vec3f\n{var lon: f32=atan2(direction.z,direction.x);var lat: f32=acos(direction.y);var sphereCoords: vec2f= vec2f(lon,lat)*RECIPROCAL_PI2*2.0;var s: f32=sphereCoords.x*0.5+0.5;v … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56194: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
- ... (26 more removed lines; see GitHub link above)
+   66917: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdEncodePixelShader: () => MU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L295-L298` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/675.js#L21-L27) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/675.js#L295-L298)

```diff
-     var tV = PV(43189);
-     const pV = "textureRepetitionFunctions",
-       fV = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243),
+       RU = yU(56342);
+     const DU = "rgbdEncodePixelShader",
+       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
+     const kU = [RU.d];
+     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L4)

```diff
-   56246: (VV, XV, PV) => {
+   56460: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L6)

```diff
-       e: () => IV
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L17)

```diff
-   56235: (VV, XV, PV) => {
+   56353: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimationDeclaration",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L30)

```diff
-   56282: (VV, XV, PV) => {
+   56349: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L32)

```diff
-       c: () => IV
+       b: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bonesDeclaration",
+       DU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L43)

```diff
-   56241: (VV, XV, PV) => {
+   56457: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L45)

```diff
-       d: () => IV
+       e: () => VU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bonesVertex",
+       DU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L56)

```diff
-   55979: (VV, XV, PV) => {
+   56492: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L58)

```diff
-       b: () => IV
+       c: () => VU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L60-L63)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L69)

```diff
-   56207: (VV, XV, PV) => {
+   56386: (UU, oU, yU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L73-L76)

```diff
-     var tV = PV(43189);
-     const pV = "imageProcessingDeclaration",
-       fV = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L82)

```diff
-   56212: (VV, XV, PV) => {
+   56498: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L84)

```diff
-       c: () => IV
+       d: () => VU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L86-L89)

```diff
-     var tV = PV(43189);
-     const pV = "imageProcessingFunctions",
-       fV = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogVertex",
+       DU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L95)

```diff
-   56048: (VV, XV, PV) => {
+   56394: (UU, oU, yU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L97)

```diff
-       e: () => IV
+       c: () => VU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L99-L102)

```diff
-     var tV = PV(43189);
-     const pV = "logDepthDeclaration",
-       fV = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogVertexDeclaration",
+       DU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L108)

```diff
-   56275: (VV, XV, PV) => {
+   56356: (UU, oU, yU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L110)

```diff
-       d: () => IV
+       b: () => VU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L112-L115)

```diff
-     var tV = PV(43189);
-     const pV = "logDepthFragment",
-       fV = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L121)

```diff
-   56285: (VV, XV, PV) => {
+   56452: (UU, oU, yU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L125-L128` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L125-L128) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L125-L128)

```diff
-     var tV = PV(43189);
-     const pV = "meshBlendTagFragmentOutput",
-       fV = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesVertex",
+       DU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L134)

```diff
-   56154: (VV, XV, PV) => {
+   56502: (UU, oU, yU) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L136)

```diff
-       e: () => IV
+       c: () => VU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L138-L141` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L138-L141) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L138-L141)

```diff
-     var tV = PV(43189);
-     const pV = "objectIdFunctions",
-       fV = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "vertexColorMixing",
+       DU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L147-L149` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L147-L149) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L147-L149)

```diff
-   56161: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   57e3: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       colorVertexShader: () => KU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L151-L189` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/676.js#L151-L167) · [Before (L151-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/676.js#L151-L189)

```diff
-     var tV = PV(43189);
-     PV(56154);
-     const pV = "prePassDeclaration",
-       fV = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   65927: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       particlesPixelShaderWGSL: () => CV
-     });
-     var tV = PV(43189),
-       pV = PV(56154),
- ... (23 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56349),
+       DU = yU(56353),
+       VU = yU(56386),
+       kU = yU(56394),
+       MU = yU(56356),
+       ZU = yU(56452),
+       nU = yU(56457),
+       TU = yU(56460),
+       hU = yU(56492),
+       PU = yU(56498),
+       pU = yU(56502);
+     const mU = "colorVertexShader",
+       CU = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     qU.c.ShadersStore[mU] || (qU.c.ShadersStore[mU] = CU);
+     const wU = [RU.b, DU.e, VU.b, kU.c, MU.b, ZU.b, nU.e, TU.c, hU.c, PU.d, pU.c];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L4)

```diff
-   56246: (VV, XV, PV) => {
+   56356: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L6)

```diff
-       e: () => IV
+       b: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L17)

```diff
-   56235: (VV, XV, PV) => {
+   56452: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L19)

```diff
-       e: () => IV
+       b: () => VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesVertex",
+       DU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L30-L32` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L30-L32) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L30-L32)

```diff
-   56282: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   67379: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       greasedLineVertexShader: () => ZU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L34-L118` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/677.js#L34-L41) · [Before (L34-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/677.js#L34-L118)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56241: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
- ... (69 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56356),
+       DU = yU(56452);
+     const VU = "greasedLineVertexShader",
+       kU = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     qU.c.ShadersStore[VU] || (qU.c.ShadersStore[VU] = kU);
+     const MU = [RU.b, DU.b];
+     for (const nU of MU) qU.c.IncludesShadersStore[nU.name] || (qU.c.IncludesShadersStore[nU.name] = nU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L4)

```diff
-   55979: (VV, XV, PV) => {
+   56486: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L6)

```diff
-       b: () => IV
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L17` → after: `L17-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L17-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L17-L70) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L17)

```diff
-   65996: (VV, XV, PV) => {
+   56378: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67036: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+ ... (38 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L19` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L72) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => gV
+       pbrVertexShader: () => XU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L21-L27` → after: `L74-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L74-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/678.js#L74-L122) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/678.js#L21-L27)

```diff
-     var tV = PV(43189),
-       pV = PV(55979);
-     const fV = "rgbdDecodePixelShader",
-       IV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     tV.d.ShadersStoreWGSL[fV] || (tV.d.ShadersStoreWGSL[fV] = IV);
-     const SV = [pV.b];
-     for (const jV of SV) tV.d.IncludesShadersStoreWGSL[jV.name] || (tV.d.IncludesShadersStoreWGSL[jV.name] = jV.shader);
+     var qU = yU(43243),
+       RU = yU(56310);
+     const DU = "pbrVertexDeclaration",
+       VU = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
+     const kU = {
+       name: DU,
+       shader: VU
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(67021),
+       TU = yU(56336),
+       hU = yU(56367),
+       PU = yU(56342),
+       pU = yU(67030),
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L4)

```diff
-   55979: (VV, XV, PV) => {
+   56492: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L6)

```diff
-       b: () => IV
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L17` → after: `L17-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L17-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L17-L82) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L17)

```diff
-   66012: (VV, XV, PV) => {
+   56386: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56498: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L19` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L84) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => gV
+       particlesVertexShader: () => PU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L21-L27` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/679.js#L86-L97) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/679.js#L21-L27)

```diff
-     var tV = PV(43189),
-       pV = PV(55979);
-     const fV = "rgbdEncodePixelShader",
-       IV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     tV.d.ShadersStoreWGSL[fV] || (tV.d.ShadersStoreWGSL[fV] = IV);
-     const SV = [pV.b];
-     for (const jV of SV) tV.d.IncludesShadersStoreWGSL[jV.name] || (tV.d.IncludesShadersStoreWGSL[jV.name] = jV.shader);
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/680.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/680.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L4)

```diff
-   56097: (VV, XV, PV) => {
+   56492: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L17)

```diff
-   55986: (VV, XV, PV) => {
+   56386: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L30)

```diff
-   55982: (VV, XV, PV) => {
+   56498: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L32)

```diff
-       e: () => IV
+       d: () => VU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogVertex",
+       DU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L43)

```diff
-   56092: (VV, XV, PV) => {
+   56394: (UU, oU, yU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "bonesVertex",
-       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogVertexDeclaration",
+       DU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L56)

```diff
-   56125: (VV, XV, PV) => {
+   56429: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L60-L63)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L69)

```diff
-   56021: (VV, XV, PV) => {
+   56504: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L71)

```diff
-       e: () => IV
+       d: () => VU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L73-L76)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "logDepthVertex",
+       DU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L82-L84)

```diff
-   56128: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
+   66836: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       skyVertexShader: () => PU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L86-L167` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/680.js#L86-L97) · [Before (L86-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/680.js#L86-L167)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56028: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogVertexDeclaration",
-       fV = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
- ... (66 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/681.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/681.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L4)

```diff
-   56116: (VV, XV, PV) => {
+   56619: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L17)

```diff
-   56015: (VV, XV, PV) => {
+   56597: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L19)

```diff
-       b: () => IV
+       e: () => VU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L21-L24` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L21-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertexDeclaration",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     yU(56563);
+     const RU = "bumpFragmentFunctions",
+       DU = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L30)

```diff
-   66230: (VV, XV, PV) => {
+   56591: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L32` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L33) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L32)

```diff
-       c: () => IV
+       b: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L34-L37` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L35-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpFragmentMainFunctions",
+       DU = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L43)

```diff
-   66219: (VV, XV, PV) => {
+   56548: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L45` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L45)

```diff
-       d: () => IV
+       e: () => VU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L47-L51` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L48-L51) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L47-L51)

```diff
-     var tV = PV(43189);
-     PV(55950), PV(55957);
-     const pV = "pbrUboDeclaration",
-       fV = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clusteredLightingFunctions",
+       DU = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L57-L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L57-L59) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L57-L59)

```diff
-   66215: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       pbrVertexShaderWGSL: () => JV
+   56624: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L61-L102` → after: `L61-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L61-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/681.js#L61-L77) · [Before (L61-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/681.js#L61-L102)

```diff
-     var tV = PV(43189),
-       pV = PV(55950),
-       fV = PV(55957),
-       IV = PV(66219),
-       SV = PV(55970),
-       gV = PV(56001),
-       jV = PV(55979),
-       ZV = PV(66228),
-       cV = PV(55982),
-       bV = PV(55986),
-       kV = PV(55989),
-       LV = PV(55997),
-       TV = PV(56008),
-       wV = PV(66230),
-       nV = PV(56015),
-       eV = PV(56021),
- ... (26 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "decalFragment",
+       DU = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56630: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "lightFragment",
+       DU = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/682.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/682.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L4)

```diff
-   56125: (VV, XV, PV) => {
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L6)

```diff
-       e: () => IV
+       b: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L17)

```diff
-   56021: (VV, XV, PV) => {
+   56605: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L30)

```diff
-   56128: (VV, XV, PV) => {
+   56641: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L32)

```diff
-       e: () => IV
+       d: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L43)

```diff
-   56028: (VV, XV, PV) => {
+   56608: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L45)

```diff
-       e: () => IV
+       c: () => VU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertexDeclaration",
-       fV = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "fogFragmentDeclaration",
+       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L56-L58)

```diff
-   56048: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
+   57007: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       colorPixelShader: () => TU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L60-L97` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/682.js#L60-L69) · [Before (L60-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/682.js#L60-L97)

```diff
-     var tV = PV(43189);
-     const pV = "logDepthDeclaration",
-       fV = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56148: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "logDepthVertex",
-       fV = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
- ... (22 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/683.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/683.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330)

#### 1. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L4)

```diff
-   56125: (VV, XV, PV) => {
+   56801: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L6)

```diff
-       e: () => IV
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L17)

```diff
-   56021: (VV, XV, PV) => {
+   56709: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L30)

```diff
-   56128: (VV, XV, PV) => {
+   56665: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L32)

```diff
-       e: () => IV
+       d: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L34-L37` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L34-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     yU(56656), yU(56663);
+     const RU = "defaultUboDeclaration",
+       DU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L43)

```diff
-   56028: (VV, XV, PV) => {
+   56675: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L47-L50` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L48-L51) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertexDeclaration",
-       fV = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L56` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L57) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L56)

```diff
-   56048: (VV, XV, PV) => {
+   56656: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L58` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L59) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L58)

```diff
-       e: () => IV
+       c: () => VU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L60-L63` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L61-L64) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L60-L63)

```diff
-     var tV = PV(43189);
-     const pV = "logDepthDeclaration",
-       fV = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L69-L71` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L70-L72) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L69-L71)

```diff
-   56148: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
+   56650: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultVertexShaderWGSL: () => dU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L73-L76` → after: `L74-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L74-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L74-L91) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L73-L76)

```diff
-     var tV = PV(43189);
-     const pV = "logDepthVertex",
-       fV = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243),
+       RU = yU(56656),
+       DU = yU(56663),
+       VU = yU(56665),
+       kU = yU(56670),
+       MU = yU(56675),
+       ZU = yU(56680),
+       nU = yU(56686),
+       TU = yU(56688),
+       hU = yU(56696),
+       PU = yU(56700),
+       pU = yU(56704),
+       mU = yU(56709),
+       CU = yU(56717),
+       wU = yU(56721);
+     const KU = "lightVxFragmentDeclaration",
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L80-L97` → after: `L95-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/683.js#L95-L120) · [Before (L80-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/683.js#L80-L97)

```diff
-     }
-   },
-   65947: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       skyVertexShaderWGSL: () => kV
-     });
-     var tV = PV(43189),
-       pV = PV(56048),
-       fV = PV(56021),
-       IV = PV(56028),
-       SV = PV(56125),
-       gV = PV(56148),
-       jV = PV(56128);
-     const ZV = "skyVertexShader",
-       cV = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
-     tV.d.ShadersStoreWGSL[ZV] || (tV.d.ShadersStoreWGSL[ZV] = cV);
- ... (2 more removed lines; see GitHub link above)
+     };
+     var lU = yU(56727),
+       sU = yU(56734),
+       rU = yU(56743),
+       aU = yU(56746),
+       OU = yU(56748),
+       JU = yU(56750),
+       GU = yU(56759),
+       YU = yU(56767),
+       QU = yU(56776),
+       AU = yU(56778),
+       HU = yU(56782),
+       bU = yU(56784),
+       xU = yU(56788),
+       NU = yU(56795),
+       zU = yU(56801),
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/684.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/684.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L4)

```diff
-   56251: (VV, XV, PV) => {
+   56688: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L6)

```diff
-       b: () => IV
+       d: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragment",
-       fV = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L17)

```diff
-   56230: (VV, XV, PV) => {
+   56776: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L19)

```diff
-       b: () => IV
+       c: () => VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L24) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L25)

```diff
-     var tV = PV(43189);
-     PV(56194);
-     const pV = "bumpFragmentFunctions",
-       fV = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "instancesVertex",
+       DU = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L31)

```diff
-   56223: (VV, XV, PV) => {
+   56663: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L33)

```diff
-       c: () => IV
+       d: () => VU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L35-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L34-L37) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L35-L38)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragmentMainFunctions",
-       fV = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "meshUboDeclaration",
+       DU = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L44)

```diff
-   56246: (VV, XV, PV) => {
+   56656: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L46)

```diff
-       e: () => IV
+       c: () => VU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L48-L51)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L57-L59` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L56-L58) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L57-L59)

```diff
-   56235: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
+   67370: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       greasedLineVertexShaderWGSL: () => TU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L61-L227` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/684.js#L60-L69) · [Before (L61-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/684.js#L61-L227)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56154: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "objectIdFunctions",
-       fV = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
- ... (151 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/685.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/685.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83)

#### 1. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L4)

```diff
-   56251: (VV, XV, PV) => {
+   56665: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L6)

```diff
-       b: () => IV
+       d: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragment",
-       fV = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     yU(56656), yU(56663);
+     const RU = "defaultUboDeclaration",
+       DU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L17)

```diff
-   56230: (VV, XV, PV) => {
+   56675: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L19)

```diff
-       b: () => IV
+       e: () => VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L21-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L22-L25) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L21-L25)

```diff
-     var tV = PV(43189);
-     PV(56194);
-     const pV = "bumpFragmentFunctions",
-       fV = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L31)

```diff
-   56223: (VV, XV, PV) => {
+   56656: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L35-L38` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L35-L38) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L35-L38)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragmentMainFunctions",
-       fV = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L44-L46)

```diff
-   56255: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   56833: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultPixelShaderWGSL: () => iU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L48-L51` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L48-L69) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L48-L51)

```diff
-     var tV = PV(43189);
-     const pV = "decalFragment",
-       fV = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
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
+       pU = yU(56863);
+     const mU = "clusteredLightingCompute",
+       CU = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nviewDirectionW: vec3f,\nvNormal: vec3f,\nlightData: vec4f,\nsliceRange: vec2u,\nglossiness: f32\n)->lightingInfo {var re … [truncated]
+     qU.c.IncludesShadersStoreWGSL[mU] || (qU.c.IncludesShadersStoreWGSL[mU] = CU);
+     const wU = {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L55-L64` → after: `L73-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L73-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/685.js#L73-L112) · [Before (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/685.js#L55-L64)

```diff
-     }
-   },
-   56268: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "lightFragment",
-       fV = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     };
+     var lU = yU(56872),
+       sU = yU(56876);
+     const rU = "fresnelFunction",
+       aU = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[rU] || (qU.c.IncludesShadersStoreWGSL[rU] = aU);
+     const OU = {
+       name: rU,
+       shader: aU
+     };
+     var JU = yU(56882),
+       GU = yU(56889),
+       YU = yU(56892),
+       QU = yU(56899),
+       AU = yU(56901),
+       HU = yU(56908),
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/686.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/686.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L4)

```diff
-   56246: (VV, XV, PV) => {
+   56675: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L17)

```diff
-   56235: (VV, XV, PV) => {
+   67134: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L19)

```diff
-       e: () => IV
+       d: () => VU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "pbrBRDFFunctions",
+       DU = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L30)

```diff
-   56282: (VV, XV, PV) => {
+   56656: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L34-L69` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/686.js#L34-L37) · [Before (L34-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/686.js#L34-L69)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   56241: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
- ... (20 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "sceneUboDeclaration",
+       DU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/687.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/687.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L4-L63` → after: `L4-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L4-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/687.js#L4-L226) · [Before (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/687.js#L4-L63)

```diff
-   56300: (VV, XV, PV) => {
-     function tV(VV) {
-       return Math.floor(VV / 8)
-     }
- 
-     function pV(VV) {
-       return 1 << VV % 8
-     }
-     PV.d(XV, {
-       OptimizeIndices: () => IV
-     });
-     class fV {
-       constructor(VV) {
-         this.size = VV, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(VV) {
- ... (44 more removed lines; see GitHub link above)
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
+ ... (207 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/688.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/688.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L4-L11` → after: `L4-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L4-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/688.js#L4-L379) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/688.js#L4-L11)

```diff
-   65861: (VV, XV, PV) => {
-     var tV;
-     PV.r(XV), PV.d(XV, {
-         ShaderLanguage: () => tV
-       }),
-       function(VV) {
-         VV[VV.GLSL = 0] = "GLSL", VV[VV.WGSL = 1] = "WGSL"
-       }(tV || (tV = {}))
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
+ ... (360 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/689.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/689.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L4-L11` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/689.js#L4-L298) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/689.js#L4-L11)

```diff
-   65867: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       postprocessVertexShader: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "postprocessVertexShader",
-       fV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/690.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/690.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/690.js#L4-L161) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/690.js#L4)

```diff
-   65914: (VV, XV, PV) => {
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
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/690.js#L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/690.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => SV
+       particlesPixelShaderWGSL: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L30` → after: `L165-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L165-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/690.js#L165-L192) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/690.js#L8-L30)

```diff
-     var tV = PV(1338),
-       pV = PV(1736),
-       fV = PV(2448),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         onGetHyperRank: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, tV.F)();
-       return (0, IV.jsxs)("div", {
-         className: "WorldCodeAiOutOfUsage",
-         children: [(0, IV.jsx)("p", {
-           className: "WorldCodeAiOutOfUsageText",
- ... (7 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56838),
+       DU = yU(56840),
+       VU = yU(56917),
+       kU = yU(56889),
+       MU = yU(56746),
+       ZU = yU(56675),
+       nU = yU(56892),
+       TU = yU(56926),
+       hU = yU(56931),
+       PU = yU(56961),
+       pU = yU(56969),
+       mU = yU(56974);
+     const CU = "geometryRenderingFragment",
+       wU = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     qU.c.IncludesShadersStoreWGSL[CU] || (qU.c.IncludesShadersStoreWGSL[CU] = wU);
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/691.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/691.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/691.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/691.js#L4)

```diff
-   65936: (VV, XV, PV) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L6` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/691.js#L97) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/691.js#L6)

```diff
-       particlesPixelShader: () => UV
+       skyPixelShaderWGSL: () => wU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L8-L22` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/691.js#L99-L109) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/691.js#L8-L22)

```diff
-     var tV = PV(43189),
-       pV = PV(55824),
-       fV = PV(55829),
-       IV = PV(55894),
-       SV = PV(55866),
-       gV = PV(55734),
-       jV = PV(55655),
-       ZV = PV(55871),
-       cV = PV(55897),
-       bV = PV(55899),
-       kV = PV(55925),
-       LV = PV(55932);
-     const TV = "geometryRenderingFragment",
-       wV = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
-     tV.d.IncludesShadersStore[TV] || (tV.d.IncludesShadersStore[TV] = wV);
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
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L27-L31` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/691.js#L114-L118) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/691.js#L27-L31)

```diff
-       eV = "particlesPixelShader",
-       sV = "#ifdef LOGARITHMICDEPTH\n#extension GL_EXT_frag_depth : enable\n#endif\nvarying vec2 vUV;varying vec4 vColor;uniform vec4 textureMask;uniform sampler2D diffuseSampler;\n#ifdef PREPASS\nuniform float geometryZeroAlphaDiscard;\n#ifdef PREPASS_POSITION\nvarying vec3 vGeo … [truncated]
-     tV.d.ShadersStore[eV] || (tV.d.ShadersStore[eV] = sV);
-     const YV = [pV.c, fV.c, IV.c, SV.d, gV.d, jV.d, ZV.c, cV.b, bV.d, kV.b, LV.c, nV];
-     for (const CV of YV) tV.d.IncludesShadersStore[CV.name] || (tV.d.IncludesShadersStore[CV.name] = CV.shader);
+       pU = "skyPixelShader",
+       mU = "varying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;unif … [truncated]
+     qU.c.ShadersStoreWGSL[pU] || (qU.c.ShadersStoreWGSL[pU] = mU);
+     const CU = [RU.d, DU.c, VU.e, kU.e, MU.b, ZU.c, nU.e, PU];
+     for (const KU of CU) qU.c.IncludesShadersStoreWGSL[KU.name] || (qU.c.IncludesShadersStoreWGSL[KU.name] = KU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/692.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/692.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/692.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/692.js#L4)

```diff
-   65957: (VV, XV, PV) => {
+   56675: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/692.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/692.js#L6)

```diff
-       allocateF64Mat4: () => pV
+       e: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/692.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/692.js#L8-L11)

```diff
-     var tV = PV(55499);
- 
-     function pV() {
-       return new tV.d(16)
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L13` → after: `L16-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/692.js#L16-L31) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/692.js#L13)

```diff
-     pV["@@MAT4_STORAGE_F64@@"] = !0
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
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/693.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/693.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/693.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/693.js#L4)

```diff
-   65962: (VV, XV, PV) => {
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
+   66923: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L6-L9` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/693.js#L19) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/693.js#L6-L9)

```diff
-       applyLightFoOffset: () => IV,
-       getFloatingOriginOffset: () => pV,
-       lightFoVersion: () => fV,
-       wrapRenderableForFO: () => SV
+       rgbdEncodePixelShaderWGSL: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L11-L57` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/693.js#L21-L30) · [Before (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/693.js#L11-L57)

```diff
-     var tV = PV(55501);
- 
-     function pV(VV) {
-       const XV = VV.camera;
-       if (!XV) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const PV = XV.worldMatrix;
-       return {
-         x: PV[12],
-         y: PV[13],
-         z: PV[14]
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/694.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/694.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L4-L9` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/694.js#L4-L14) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/694.js#L4-L9)

```diff
-   65970: (VV, XV, PV) => {
-     function tV(VV, XV, PV, tV, pV, fV, IV) {
-       const SV = XV,
-         gV = tV,
-         jV = PV;
-       VV[jV + 0] = SV[gV + 0], VV[jV + 1] = SV[gV + 1], VV[jV + 2] = SV[gV + 2], VV[jV + 3] = SV[gV + 3], VV[jV + 4] = SV[gV + 4], VV[jV + 5] = SV[gV + 5], VV[jV + 6] = SV[gV + 6], VV[jV + 7] = SV[gV + 7], VV[jV + 8] = SV[gV + 8], VV[jV + 9] = SV[gV + 9], VV[jV + 10] = SV[gV + 10 … [truncated]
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L11-L18` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/694.js#L16-L27) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/694.js#L11-L18)

```diff
- 
-     function pV(VV) {
-       return (XV, PV, pV, fV) => {
-         const IV = VV.camera;
-         if (!IV) return void tV(XV, PV, pV, fV, 0, 0, 0);
-         const SV = IV.worldMatrix;
-         tV(XV, PV, pV, fV, SV[12], SV[13], SV[14])
-       }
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L21-L23` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/694.js#L149-L171) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/694.js#L21-L23)

```diff
-       makePackMeshWorld: () => pV,
-       packMat4IntoF32WithOffset: () => tV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/695.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/695.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/695.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/695.js#L4-L6)

```diff
-   65975: (VV, XV, PV) => {
-     function tV(VV) {
-       return VV.features.has("timestamp-query")
+   56801: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L32` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/695.js#L16-L27) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/695.js#L8-L32)

```diff
- 
-     function pV(VV) {
-       return tV(VV) ? {
-         device: VV,
-         markerPipeline: VV.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: VV.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
-         }),
-         querySet: VV.createQuerySet({
-           type: "timestamp",
-           count: 2
- ... (9 more removed lines; see GitHub link above)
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L34-L42` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/695.js#L29-L40) · [Before (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/695.js#L34-L42)

```diff
- 
-     function fV(VV, XV) {
-       const PV = XV.beginComputePass({
-         timestampWrites: {
-           querySet: VV.querySet,
-           beginningOfPassWriteIndex: 0
-         }
-       });
-       PV.setPipeline(VV.markerPipeline), PV.dispatchWorkgroups(1), PV.end()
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
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L44-L52` → after: `L42-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L42-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/695.js#L42-L54) · [Before (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/695.js#L44-L52)

```diff
- 
-     function IV(VV, XV) {
-       const PV = XV.beginComputePass({
-         timestampWrites: {
-           querySet: VV.querySet,
-           endOfPassWriteIndex: 1
-         }
-       });
-       PV.setPipeline(VV.markerPipeline), PV.dispatchWorkgroups(1), PV.end()
+   },
+   67129: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     yU(56656), yU(56663);
+     const RU = "pbrUboDeclaration",
+       DU = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L54-L69` → after: `L56-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L56-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/695.js#L56-L105) · [Before (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/695.js#L54-L69)

```diff
- 
-     function SV(VV) {
-       if (VV.inFlight > 3) return;
-       const XV = VV.device,
-         PV = VV.pool.pop() ?? XV.createBuffer({
-           size: 16,
-           usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
-         }),
-         tV = XV.createCommandEncoder();
-       tV.resolveQuerySet(VV.querySet, 0, 2, VV.resolveBuf, 0), tV.copyBufferToBuffer(VV.resolveBuf, 0, PV, 0, 16), XV.queue.submit([tV.finish()]), VV.inFlight++, PV.mapAsync(GPUMapMode.READ).then((() => {
-         const XV = new BigInt64Array(PV.getMappedRange()),
-           tV = Number(XV[1] - XV[0]) / 1e6;
-         tV >= 0 && tV < 5e3 && (VV.lastMs = VV.lastMs > 0 ? .8 * VV.lastMs + .2 * tV : tV), PV.unmap(), VV.pool.push(PV), VV.inFlight--
-       }), (() => {
-         VV.inFlight--
-       }))
+   },
+   67120: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       pbrVertexShaderWGSL: () => SU
+     });
+     var qU = yU(43243),
+       RU = yU(56656),
+       DU = yU(56663),
+       VU = yU(67129),
+       kU = yU(56670),
+       MU = yU(56700),
+       ZU = yU(56675),
+       nU = yU(67134),
+       TU = yU(56680),
+       hU = yU(56686),
+       PU = yU(56688),
+ ... (34 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/696.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/696.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13)

#### 1. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L4-L7` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/696.js#L4-L14) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/696.js#L4-L7)

```diff
-   65982: (VV, XV, PV) => {
-     function tV(VV, XV) {
-       for (const PV of VV._frameGraph._tasks)
-         if (PV?._config && PV._colorAttachment && (PV._config.rt === XV.scRT || PV._config.rst === XV.scRT)) return PV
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
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L9-L21` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/696.js#L16-L27) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/696.js#L9-L21)

```diff
- 
-     function pV(VV, XV) {
-       const PV = VV._renderingContexts[VV._renderingContexts.length - 1];
-       if (!PV?._frameGraph) return;
-       const pV = tV(XV, VV);
-       if (!pV) return;
-       if (1 === VV.msaaSamples) return void(pV._config.clr = !1);
-       const fV = pV.enabled;
-       pV._config.clr = !0, pV.enabled = !1, XV._beforeRender.unshift((() => {
-         const XV = tV(PV, VV),
-           IV = XV?._config.rst === VV.scRT && XV._config.rt._colorView;
-         pV.enabled = !!IV && fV, pV._config.clr = !IV, IV && (pV._colorAttachment.view = IV)
-       }))
+   },
+   56717: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L24-L25` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/696.js#L84-L101) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/696.js#L24-L25)

```diff
-       configureSwapchainOverlayScene: () => pV
-     })
+       particlesVertexShaderWGSL: () => PU
+     });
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
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/697.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/697.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/697.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/697.js#L4)

```diff
-   65985: (VV, XV, PV) => {
+   56808: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/697.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/697.js#L6)

```diff
-       createShadowTask: () => fV
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L11)

```diff
-     var tV = null;
- 
-     function pV(VV) {
-       return tV?.get(VV)
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L13-L71` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/697.js#L16-L27) · [Before (L13-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/697.js#L13-L71)

```diff
- 
-     function fV(VV, XV) {
-       const PV = new Set;
-       0;
-       const tV = {
-         name: "dc",
-         engine: VV,
-         RT: XV,
-         _passes: [],
-         async _preload() {
-           const VV = [];
-           for (const PV of XV.lights) {
-             const XV = PV.shadowGenerator,
-               tV = XV ? pV(XV) : null;
-             XV?._preloadShadowTask && tV && VV.push(IV(XV, tV))
-           }
- ... (43 more removed lines; see GitHub link above)
+   },
+   56717: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertexDeclaration",
+       DU = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L73-L74` → after: `L29-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L29-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/697.js#L29-L100) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/697.js#L73-L74)

```diff
-     async function IV(VV, XV) {
-       VV._preloadPending = XV, await (VV._preloadShadowTask?.(XV)), VV._preloadPending === XV && (VV._preloadPending = void 0)
+   },
+   56812: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "fogVertex",
+       DU = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56721: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/698.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/698.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L4-L9)

```diff
-   65991: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       A: () => jV,
-       B: () => cV,
-       C: () => ZV,
-       X: () => bV
+   56936: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L11-L15` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L8-L14) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L11-L15)

```diff
-     var tV = PV(55492),
-       pV = (VV, XV) => VV.order - XV.order;
- 
-     function fV(VV, XV, PV) {
-       VV.pendingDisposers.set(XV, PV)
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L17-L19` → after: `L16-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L16-L28) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L17-L19)

```diff
- 
-     function IV(VV, XV, PV) {
-       PV && VV.pendingDisposers.get(XV) === PV && VV.pendingDisposers.delete(XV)
+   },
+   56908: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     yU(56876);
+     const RU = "bumpFragmentFunctions",
+       DU = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L21-L27` → after: `L30-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L30-L41) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L21-L27)

```diff
-     var SV = null,
-       gV = null;
- 
-     function jV(VV, XV, PV, tV) {
-       if (!XV || PV.material !== XV) return tV ?? Promise.resolve();
-       const pV = cV(VV, XV._buildGroup, PV);
-       return tV ? Promise.all([tV, pV]).then((() => {})) : pV
+   },
+   56901: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpFragmentMainFunctions",
+       DU = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L29-L39` → after: `L43-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L43-L54) · [Before (L29-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L29-L39)

```diff
- 
-     function ZV(VV, XV, PV) {
-       let tV = PV;
-       for (const pV of XV) {
-         const XV = Array.isArray(pV),
-           PV = XV ? pV[0] : pV;
-         tV = jV(VV, XV ? pV[1] : PV.material, PV, tV)
-       }
-       return (tV ?? Promise.resolve()).catch((XV => {
-         VV._runtimeBuilds?._x(XV)
-       }))
+   },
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
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L41-L64` → after: `L56-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L56-L67) · [Before (L41-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L41-L64)

```diff
- 
-     function cV(VV, XV, tV) {
-       if (VV._z || !VV.meshes.includes(tV)) return VV._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
-       if (function(VV, XV, PV) {
-           for (const [pV, fV] of VV._groups)
-             if (pV !== XV) {
-               const VV = fV.indexOf(PV);
-               VV >= 0 && fV.splice(VV, 1)
-             } let tV = VV._groups.get(XV);
-           tV || (tV = [], VV._groups.set(XV, tV));
-           tV.includes(PV) || tV.push(PV)
-         }(VV, XV, tV), "pbr" === XV._materialFamily && (VV._built || VV._groups.get(XV)?.r)) {
-         const XV = VV._runtimeBuilds ?? kV(VV),
-           tV = PV.e(728).then((() => PV(66477))).then((XV => {
-             let {
-               rebuildScenePbrPipelines: PV
- ... (8 more removed lines; see GitHub link above)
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
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L66-L68` → after: `L69-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L69-L80) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L66-L68)

```diff
- 
-     function bV(VV, XV, PV) {
-       return VV._z ? Promise.resolve(void 0) : (VV._runtimeBuilds ?? kV(VV)).exclusive(XV, PV)
+   },
+   56838: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "objectIdFunctions",
+       DU = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L70-L250` → after: `L82-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L82-L93) · [Before (L70-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L70-L250)

```diff
- 
-     function kV(VV) {
-       const XV = {
-           KL: !1,
-           error: null,
-           active: new Set,
-           chains: new WeakMap,
-           generations: new WeakMap,
-           installed: new WeakMap,
-           installedMeshes: new Set,
-           pendingDisposers: new WeakMap,
-           tail: null
-         },
-         PV = VV,
-         jV = {
-           queue: (PV, ZV) => {
- ... (165 more removed lines; see GitHub link above)
+   },
+   67309: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrDielectricReflectance",
+       DU = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L252-L258` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L95-L106) · [Before (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L252-L258)

```diff
- 
-     function LV(VV, XV, PV) {
-       const tV = XV.installed.get(PV);
-       if (tV) {
-         for (const XV of tV) gV?.get(XV)?.scenes.get(VV)?.delete(PV);
-         XV.installed.delete(PV), XV.installedMeshes.delete(PV)
-       }
+   },
+   67314: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrGeometryInfo",
+       DU = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L260-L262` → after: `L108-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L108-L119) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L260-L262)

```diff
- 
-     function TV(VV, XV, PV) {
-       LV(VV, XV, PV)
+   },
+   67316: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrIblFunctions",
+       DU = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L264-L266` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L121-L132) · [Before (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L264-L266)

```diff
- 
-     function wV(VV, XV, PV, tV, pV, fV) {
-       return !XV.KL && XV.generations.get(tV) === fV && VV.meshes.includes(tV) && tV.material === pV && pV._buildGroup === PV
+   },
+   67324: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrSubsurfaceLayerData",
+       DU = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L268-L282` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L134-L145) · [Before (L268-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L268-L282)

```diff
- 
-     function nV(VV, XV, PV, pV) {
-       const fV = VV._meshDisposables.get(PV);
-       if (fV && fV !== pV) {
-         VV._meshDisposables.delete(PV);
-         for (const VV of fV) VV()
-       }
-       if (pV)
-         if (VV.meshes.includes(PV)) VV._meshDisposables.set(PV, pV);
-         else if (XV.KL)
-         for (const tV of pV) tV();
-       else(0, tV.f)(VV.surface.engine, (() => {
-         for (const VV of pV) VV()
-       }));
-       IV(XV, PV, pV)
+   },
+   67318: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrTransmissionLayerData",
+       DU = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L284-L288` → after: `L147-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L147-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/698.js#L147-L230) · [Before (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/698.js#L284-L288)

```diff
- 
-     function eV(VV, XV) {
-       if (!XV.KL) return;
-       const PV = VV._disposables.splice(0);
-       for (const tV of PV) tV()
+   },
+   67160: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "pbrFragmentReflectionDeclaration",
+       DU = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\nvar reflectionSamplerSampler: sampler;var reflectionSampler: texture_cube<f32>;\n#ifdef LODBASEDMICROSFURACE\n#else\nvar reflectionLowSamplerSampler: sampler;var reflectionLowSampler: texture_cube<f32>;var reflectionHighSamp … [truncated]
+     qU.c.IncludesShadersStoreWGSL[RU] || (qU.c.IncludesShadersStoreWGSL[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67219: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/699.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/699.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/699.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/699.js#L4-L6)

```diff
-   66004: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       postprocessVertexShaderWGSL: () => IV
+   56936: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L8-L11` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/699.js#L8-L64) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/699.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "postprocessVertexShader",
-       fV = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/700.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/700.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/700.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/700.js#L4)

```diff
-   66019: (VV, XV, PV) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/700.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/700.js#L6)

```diff
-       lod3DPixelShader: () => IV
+       colorPixelShaderWGSL: () => TU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/700.js#L60-L69) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/700.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "lod3DPixelShader",
-       fV = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/701.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/701.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094)

#### 1. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/701.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/701.js#L4-L6)

```diff
-   66026: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       lodCubePixelShader: () => IV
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/701.js#L15-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/701.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "lodCubePixelShader",
-       fV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/702.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/702.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026)

#### 1. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L4` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/702.js#L4-L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/702.js#L4)

```diff
-   66034: (VV, XV, PV) => {
+   66772: (UU, oU, yU) => {
+     var qU;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L6-L15` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/702.js#L7-L11) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/702.js#L6-L15)

```diff
-       lodPixelShader: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "lodPixelShader",
-       fV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+         ShaderLanguage: () => qU
+       }),
+       function(UU) {
+         UU[UU.GLSL = 0] = "GLSL", UU[UU.WGSL = 1] = "WGSL"
+       }(qU || (qU = {}))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/703.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/703.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986)

#### 1. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/703.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/703.js#L4)

```diff
-   66037: (VV, XV, PV) => {
+   66775: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/703.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/703.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => IV
+       postprocessVertexShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "lod3DPixelShader",
-       fV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "postprocessVertexShader",
+       DU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/704.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/704.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/704.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/704.js#L4)

```diff
-   66044: (VV, XV, PV) => {
+   66809: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/704.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/704.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => IV
+       WorldCodeAiOutOfUsage: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L8-L14` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/704.js#L8-L30) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/704.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "lodCubePixelShader",
-       fV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/705.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/705.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/705.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/705.js#L4)

```diff
-   66047: (VV, XV, PV) => {
+   66830: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/705.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/705.js#L6)

```diff
-       lodPixelShaderWGSL: () => IV
+       particlesPixelShader: () => lU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L8-L11` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/705.js#L8-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/705.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "lodPixelShader",
-       fV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/706.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/706.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618)

#### 1. `bundles/preprod.bloxd.io/chunks/js/706.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L6)

```diff
-   66054: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       passPixelShaderWGSL: () => IV
+   66866: (UU, oU, yU) => {
+     yU.d(oU, {
+       allocateF64Mat4: () => RU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/706.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/706.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/706.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "passPixelShader",
-       fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56184);
+ 
+     function RU() {
+       return new qU.g(16)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/707.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/707.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/707.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/707.js#L4)

```diff
-   66061: (VV, XV, PV) => {
+   66874: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/707.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/707.js#L6)

```diff
-       passPixelShader: () => IV
+       applyLightFoOffset: () => VU,
+       getFloatingOriginOffset: () => RU,
+       lightFoVersion: () => DU,
+       wrapRenderableForFO: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L14` → after: `L11-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/707.js#L11-L57) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/707.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "passPixelShader",
-       fV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/708.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/708.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/708.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/708.js#L4)

```diff
-   66063: (VV, XV, PV) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L6-L15` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/708.js#L21-L23) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/708.js#L6-L15)

```diff
-       passCubePixelShaderWGSL: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "passCubePixelShader",
-       fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+       makePackMeshWorld: () => RU,
+       packMat4IntoF32WithOffset: () => qU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/709.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/709.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/709.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/709.js#L4)

```diff
-   66066: (VV, XV, PV) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/709.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/709.js#L6-L15)

```diff
-       passCubePixelShader: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "passCubePixelShader",
-       fV = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+       createGpuFrameTimer: () => RU,
+       destroyGpuFrameTimer: () => MU,
+       gpuFrameTimerBegin: () => DU,
+       gpuFrameTimerEnd: () => VU,
+       gpuFrameTimerResolve: () => kU,
+       gpuTimingSupportedFor: () => qU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/710.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/710.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/710.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/710.js#L4)

```diff
-   66080: (VV, XV, PV) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/710.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/710.js#L6-L15)

```diff
-       fxaaPixelShaderWGSL: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fxaaPixelShader",
-       fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+       configureSwapchainOverlayScene: () => RU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/711.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/711.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/711.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/711.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/711.js#L4-L6)

```diff
-   66088: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       fxaaVertexShaderWGSL: () => IV
+   66890: (UU, oU, yU) => {
+     yU.d(oU, {
+       createShadowTask: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/711.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-02d6c28e719b1a33fd0925f5515de3b4851cf85ddb045074cbbaf634fdba1ba5) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/711.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/711.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "fxaaVertexShader",
-       fV = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/712.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/712.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223)

#### 1. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/712.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/712.js#L4)

```diff
-   66095: (VV, XV, PV) => {
+   66892: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/712.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/712.js#L6)

```diff
-       fxaaPixelShader: () => IV
+       A: () => ZU,
+       B: () => TU,
+       C: () => nU,
+       X: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/712.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-044376e3195b8bc0c93d8575aeb77a05cd02c7a26a3e865c8fe553a04957a223) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/712.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/712.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "fxaaPixelShader",
-       fV = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/713.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/713.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/713.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/713.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/713.js#L4)

```diff
-   66098: (VV, XV, PV) => {
+   66912: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/713.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/713.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/713.js#L6)

```diff
-       fxaaVertexShader: () => IV
+       postprocessVertexShaderWGSL: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/713.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ecaeee92642fab384b35c8e09b105dc4e4447ad3f3b159e28fa6c12d6f657e2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/713.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/713.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "fxaaVertexShader",
-       fV = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "postprocessVertexShader",
+       DU = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/714.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/714.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/714.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/714.js#L4-L18)

```diff
-   66110: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     PV(55633), PV(55635);
-     const pV = "pbrUboDeclaration",
-       fV = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66136: (VV, XV, PV) => {
+   66928: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/714.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/714.js#L20)

```diff
-       pbrPixelShader: () => CP
+       lod3DPixelShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/714.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9b8f7ec30c215bb6fc30743dc05c1d7ffe96ccf43a70507ea46110a361f29a8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/714.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/714.js#L22-L242)

```diff
-     var tV = PV(43189),
-       pV = PV(55824),
-       fV = PV(55829),
-       IV = PV(55836),
-       SV = PV(55819);
-     const gV = "pbrFragmentDeclaration",
-       jV = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     tV.d.IncludesShadersStore[gV] || (tV.d.IncludesShadersStore[gV] = jV);
-     const ZV = {
-       name: gV,
-       shader: jV
-     };
-     var cV = PV(55633),
-       bV = PV(55635),
-       kV = PV(66110),
-       LV = PV(55686),
- ... (205 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lod3DPixelShader",
+       DU = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/715.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/715.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/715.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/715.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/715.js#L4-L6)

```diff
-   66127: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   66930: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lodCubePixelShader: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/715.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aa4579bb6b937ed0114fdce2f7fd6dd7df850e83bc87c1e0d6b0a25a4c60e9fa) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/715.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/715.js#L8-L195)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66188: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "hdrFilteringFunctions",
-       fV = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodCubePixelShader",
+       DU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/716.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/716.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449)

#### 1. `bundles/preprod.bloxd.io/chunks/js/716.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/716.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/716.js#L4-L6)

```diff
-   66127: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   66933: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lodPixelShader: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/716.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-72ff6b3f85f9874b1029691adb4557efc973341ba067288fec00e1e60a930449) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/716.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/716.js#L8-L115)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66306: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     PV(55633), PV(55635);
-     const pV = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodPixelShader",
+       DU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/717.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/717.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/717.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/717.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/717.js#L4-L18)

```diff
-   66219: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     PV(55950), PV(55957);
-     const pV = "pbrUboDeclaration",
-       fV = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66233: (VV, XV, PV) => {
+   66940: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/717.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/717.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/717.js#L20)

```diff
-       pbrPixelShaderWGSL: () => LP
+       lod3DPixelShaderWGSL: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/717.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-30ef76cbc4671357866cd5f712ae963995327e78555204f48be6ad885ff88596) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/717.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/717.js#L22-L222)

```diff
-     var tV = PV(43189),
-       pV = PV(56154),
-       fV = PV(56161),
-       IV = PV(56170),
-       SV = PV(55950),
-       gV = PV(55957),
-       jV = PV(66219),
-       ZV = PV(56001),
-       cV = PV(66235),
-       bV = PV(56175),
-       kV = PV(56194);
-     const LV = "samplerFragmentAlternateDeclaration",
-       TV = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     tV.d.IncludesShadersStoreWGSL[LV] || (tV.d.IncludesShadersStoreWGSL[LV] = TV);
-     const wV = {
-       name: LV,
- ... (185 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lod3DPixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/718.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/718.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ab6f53ead76f834793f3d3b56df7abc6077418748227da150f521ce08b31e206)

#### 1. `bundles/preprod.bloxd.io/chunks/js/718.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ab6f53ead76f834793f3d3b56df7abc6077418748227da150f521ce08b31e206R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ab6f53ead76f834793f3d3b56df7abc6077418748227da150f521ce08b31e206) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/718.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/718.js#L4-L6)

```diff
-   66230: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   66946: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lodCubePixelShaderWGSL: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/718.js` (Changed code · before: `L8-L210` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ab6f53ead76f834793f3d3b56df7abc6077418748227da150f521ce08b31e206R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ab6f53ead76f834793f3d3b56df7abc6077418748227da150f521ce08b31e206) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/718.js#L8-L11) · [Before (L8-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/718.js#L8-L210)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66271: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "hdrFilteringFunctions",
-       fV = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
- ... (187 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodCubePixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/719.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/719.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08e6e3a804240ba769df8018b391567696b9265120ce26afb5acd4777a4d93cf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/719.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08e6e3a804240ba769df8018b391567696b9265120ce26afb5acd4777a4d93cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08e6e3a804240ba769df8018b391567696b9265120ce26afb5acd4777a4d93cf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/719.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/719.js#L4-L6)

```diff
-   66230: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   66955: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       lodPixelShaderWGSL: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/719.js` (Changed code · before: `L8-L88` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08e6e3a804240ba769df8018b391567696b9265120ce26afb5acd4777a4d93cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08e6e3a804240ba769df8018b391567696b9265120ce26afb5acd4777a4d93cf) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/719.js#L8-L11) · [Before (L8-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/719.js#L8-L88)

```diff
-     var tV = PV(43189);
-     const pV = "harmonicsFunctions",
-       fV = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66350: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     PV(55950), PV(55957);
-     const pV = "openpbrUboDeclaration",
- ... (65 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "lodPixelShader",
+       DU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     qU.c.ShadersStoreWGSL[RU] || (qU.c.ShadersStoreWGSL[RU] = DU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/720.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/720.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997)

#### 1. `bundles/preprod.bloxd.io/chunks/js/720.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/720.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/720.js#L4-L96)

```diff
-   66322: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "openpbrDielectricReflectance",
-       fV = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   66327: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
- ... (77 more removed lines; see GitHub link above)
+   66959: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/720.js` (Changed code · before: `L98` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-79f8e97b629c44986b232799b86b56b683d17b984b4aae8b704f6ac7e664f997) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/720.js#L6) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/720.js#L98)

```diff
-       openpbrPixelShader: () => SP
+       passPixelShaderWGSL: () => VU
```
