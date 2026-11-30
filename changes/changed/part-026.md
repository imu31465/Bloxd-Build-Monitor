# Changed — Bundle Modifications Report (Part 026 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `26 / 76` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/669.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/669.js#L15-L30)

```diff
-     class NW {
-       constructor(WW) {
-         this.size = WW, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(WW) {
-         if (WW >= this.size) throw new RangeError("Bit index out of range");
-         const iW = mW(WW),
-           OW = EW(WW);
-         return 0 !== (this._byteArray[iW] & OW)
-       }
-       set(WW, iW) {
-         if (WW >= this.size) throw new RangeError("Bit index out of range");
-         const OW = mW(WW),
-           NW = EW(WW);
-         iW ? this._byteArray[OW] |= NW : this._byteArray[OW] &= ~NW
-       }
+     var oC = lC(42376);
+     const aC = "harmonicsFunctions",
+       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L32-L63` → after: `L42-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L42-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/669.js#L42-L105) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/669.js#L32-L63)

```diff
- 
-     function PW(WW) {
-       const iW = [],
-         OW = WW.length / 3;
-       for (let NW = 0; NW < OW; NW++) iW.push([WW[3 * NW], WW[3 * NW + 1], WW[3 * NW + 2]]);
-       const mW = new Map;
-       for (let NW = 0; NW < iW.length; NW++) {
-         const WW = iW[NW];
-         for (const iW of WW) {
-           let WW = mW.get(iW);
-           WW || mW.set(iW, WW = []), WW.push(NW)
-         }
-       }
-       const EW = new NW(OW),
-         PW = [],
-         LW = WW => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   65390: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     lC(55048), lC(55054);
+     const aC = "pbrUboDeclaration",
+       PC = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65388: (CC, DC, lC) => {
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4-L5` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/670.js#L4-L82) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/670.js#L4-L5)

```diff
-   64402: (WW, iW, OW) => {
-     var mW;
+   55225: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "clipPlaneVertex",
+       PC = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   55125: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L7-L11` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/670.js#L84-L101) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/670.js#L7-L11)

```diff
-         ShaderLanguage: () => mW
-       }),
-       function(WW) {
-         WW[WW.GLSL = 0] = "GLSL", WW[WW.WGSL = 1] = "WGSL"
-       }(mW || (mW = {}))
+       particlesVertexShaderWGSL: () => kC
+     });
+     var oC = lC(42376),
+       aC = lC(55125),
+       PC = lC(55128),
+       AC = lC(55151),
+       KC = lC(55225),
+       LC = lC(55234),
+       vC = lC(55248);
+     const bC = "particlesVertexShader",
+       cC = "attribute position: vec3f;attribute color: vec4f;attribute angle: f32;attribute size: vec2f;\n#ifdef ANIMATESHEET\nattribute cellIndex: f32;\n#endif\n#ifndef BILLBOARD\nattribute direction: vec3f;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute direction: vec3f;\n#endif … [truncated]
+     oC.d.ShadersStoreWGSL[bC] || (oC.d.ShadersStoreWGSL[bC] = cC);
+     const hC = [aC.e, PC.e, AC.c, KC.d, LC.b, vC.c];
+     for (const QC of hC) oC.d.IncludesShadersStoreWGSL[QC.name] || (oC.d.IncludesShadersStoreWGSL[QC.name] = QC.shader);
+     const kC = {
+       name: bC,
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/671.js#L4)

```diff
-   64405: (WW, iW, OW) => {
+   55225: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "clipPlaneVertex",
+       PC = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   55125: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/671.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/671.js#L6)

```diff
-       postprocessVertexShader: () => PW
+       skyVertexShaderWGSL: () => kC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/671.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "postprocessVertexShader",
-       NW = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(55151),
+       PC = lC(55125),
+       AC = lC(55128),
+       KC = lC(55225),
+       LC = lC(55248),
+       vC = lC(55234);
+     const bC = "skyVertexShader",
+       cC = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying v … [truncated]
+     oC.d.ShadersStoreWGSL[bC] || (oC.d.ShadersStoreWGSL[bC] = cC);
+     const hC = [aC.c, PC.e, AC.e, KC.d, LC.c, vC.b];
+     for (const QC of hC) oC.d.IncludesShadersStoreWGSL[QC.name] || (oC.d.IncludesShadersStoreWGSL[QC.name] = QC.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/672.js#L4-L200) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   64422: (WW, iW, OW) => {
+   55349: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "bumpFragment",
+       PC = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   55324: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+ ... (181 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L6-L30` → after: `L202-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L202-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/672.js#L202-L230) · [Before (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/672.js#L6-L30)

```diff
-       WorldCodeAiOutOfUsage: () => LW
-     });
-     var mW = OW(1172),
-       EW = OW(3210),
-       NW = OW(1532),
-       PW = OW(1283);
- 
-     function LW(WW) {
-       let {
-         onGetSuperRank: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, mW.B)(), LW = (0, EW.o)(Date.now()), cW = OW(LW.nameKey);
-       return (0, PW.jsxs)("div", {
-         className: "WorldCodeAiOutOfUsage",
- ... (9 more removed lines; see GitHub link above)
+       geometryPixelShaderWGSL: () => jC
+     });
+     var oC = lC(42376),
+       aC = lC(55257),
+       PC = lC(55332),
+       AC = lC(55318),
+       KC = lC(55297),
+       LC = lC(55324),
+       vC = lC(55081),
+       bC = lC(65430),
+       cC = lC(55048),
+       hC = lC(65399),
+       kC = lC(65589),
+       QC = lC(65494),
+       rC = lC(55299),
+       yC = lC(65592),
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6)

```diff
-   64439: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       particlesPixelShader: () => KW
+   55349: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L22` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L11) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L22)

```diff
-     var mW = OW(41392),
-       EW = OW(54254),
-       NW = OW(54257),
-       PW = OW(54343),
-       LW = OW(54308),
-       cW = OW(54166),
-       wW = OW(54093),
-       tW = OW(54314),
-       ZW = OW(54347),
-       xW = OW(54352),
-       lW = OW(54377),
-       AW = OW(54380);
-     const bW = "geometryRenderingFragment",
-       jW = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
-     mW.c.IncludesShadersStore[bW] || (mW.c.IncludesShadersStore[bW] = jW);
+     var oC = lC(42376);
+     const aC = "bumpFragment",
+       PC = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L24-L31` → after: `L13-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L13-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/673.js#L13-L64) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/673.js#L24-L31)

```diff
-         name: bW,
-         shader: jW
-       },
-       kW = "particlesPixelShader",
-       sW = "#ifdef LOGARITHMICDEPTH\n#extension GL_EXT_frag_depth : enable\n#endif\nvarying vec2 vUV;varying vec4 vColor;uniform vec4 textureMask;uniform sampler2D diffuseSampler;\n#ifdef PREPASS\nuniform float geometryZeroAlphaDiscard;\n#ifdef PREPASS_POSITION\nvarying vec3 vGeo … [truncated]
-     mW.c.ShadersStore[kW] || (mW.c.ShadersStore[kW] = sW);
-     const MW = [EW.b, NW.c, PW.b, LW.c, cW.b, wW.b, tW.e, ZW.c, xW.b, lW.e, AW.d, UW];
-     for (const SW of MW) mW.c.IncludesShadersStore[SW.name] || (mW.c.IncludesShadersStore[SW.name] = SW.shader);
+       name: aC,
+       shader: PC
+     }
+   },
+   55324: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     lC(55297);
+     const aC = "bumpFragmentFunctions",
+       PC = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   64470: (WW, iW, OW) => {
+   55341: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/674.js#L6)

```diff
-       allocateF64Mat4: () => EW
+       e: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L11` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L11)

```diff
-     var mW = OW(53896);
- 
-     function EW() {
-       return new mW.g(16)
+     var oC = lC(42376);
+     const aC = "clipPlaneFragment",
+       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L13` → after: `L16-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L16-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/674.js#L16-L73) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/674.js#L13)

```diff
-     EW["@@MAT4_STORAGE_F64@@"] = !0
+   },
+   55332: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "clipPlaneFragmentDeclaration",
+       PC = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   55384: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/675.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/675.js#L4-L11)

```diff
-   64479: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       applyLightFoOffset: () => PW,
-       getFloatingOriginOffset: () => EW,
-       lightFoVersion: () => NW,
-       wrapRenderableForFO: () => LW
-     });
-     var mW = OW(53901);
+   55399: (CC, DC, lC) => {
+     function oC(CC) {
+       return Math.floor(CC / 8)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L14-L24` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/675.js#L10-L29) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/675.js#L14-L24)

```diff
-       const iW = WW.camera;
-       if (!iW) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const OW = iW.worldMatrix;
-       return {
-         x: OW[12],
-         y: OW[13],
-         z: OW[14]
+       return 1 << CC % 8
+     }
+     lC.d(DC, {
+       OptimizeIndices: () => AC
+     });
+     class PC {
+       constructor(CC) {
+         this.size = CC, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(CC) {
+         if (CC >= this.size) throw new RangeError("Bit index out of range");
+         const DC = oC(CC),
+           lC = aC(CC);
+         return 0 !== (this._byteArray[DC] & lC)
+       }
+       set(CC, DC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L29-L37` → after: `L34-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L34-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/675.js#L34-L61) · [Before (L29-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/675.js#L29-L37)

```diff
-       return WW.camera ? WW.camera.worldMatrixVersion : 0
-     }
- 
-     function PW(WW, iW) {
-       const OW = iW.camera?.worldMatrix;
-       if (!OW) return;
-       const EW = OW[12],
-         NW = OW[13],
-         PW = OW[14];
+       const DC = [],
+         lC = CC.length / 3;
+       for (let PC = 0; PC < lC; PC++) DC.push([CC[3 * PC], CC[3 * PC + 1], CC[3 * PC + 2]]);
+       const oC = new Map;
+       for (let PC = 0; PC < DC.length; PC++) {
+         const CC = DC[PC];
+         for (const DC of CC) {
+           let CC = oC.get(DC);
+           CC || oC.set(DC, CC = []), CC.push(PC)
+         }
+       }
+       const aC = new PC(lC),
+         AC = [],
+         KC = CC => {
+           const lC = [CC];
+           for (; lC.length > 0;) {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L39-L57` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/675.js#L63) · [Before (L39-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/675.js#L39-L57)

```diff
-       for (const cW of iW.lights) {
-         if (LW >= mW.b) break;
-         if (!cW._writeLightUbo) continue;
-         const iW = 4 + 16 * LW,
-           OW = WW[iW + 3];
-         if (0 === OW || 2 === OW) {
-           const OW = cW.worldMatrix;
-           WW[iW] = OW[12] - EW, WW[iW + 1] = OW[13] - NW, WW[iW + 2] = OW[14] - PW
-         }
-         LW++
-       }
-     }
- 
-     function LW(WW, iW, OW) {
-       let mW = -1;
-       return () => {
- ... (3 more removed lines; see GitHub link above)
+       for (const PC of AC) CC[LC++] = PC[0], CC[LC++] = PC[1], CC[LC++] = PC[2]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4-L19` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L5) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L19)

```diff
-   64482: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW, EW, NW, PW) {
-       const LW = iW,
-         cW = mW,
-         wW = OW;
-       WW[wW + 0] = LW[cW + 0], WW[wW + 1] = LW[cW + 1], WW[wW + 2] = LW[cW + 2], WW[wW + 3] = LW[cW + 3], WW[wW + 4] = LW[cW + 4], WW[wW + 5] = LW[cW + 5], WW[wW + 6] = LW[cW + 6], WW[wW + 7] = LW[cW + 7], WW[wW + 8] = LW[cW + 8], WW[wW + 9] = LW[cW + 9], WW[wW + 10] = LW[cW + 10 … [truncated]
-     }
- 
-     function EW(WW) {
-       return (iW, OW, EW, NW) => {
-         const PW = WW.camera;
-         if (!PW) return void mW(iW, OW, EW, NW, 0, 0, 0);
-         const LW = PW.worldMatrix;
-         mW(iW, OW, EW, NW, LW[12], LW[13], LW[14])
-       }
-     }
+   65043: (CC, DC, lC) => {
+     var oC;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L21-L23` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/676.js#L7-L11) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/676.js#L21-L23)

```diff
-       makePackMeshWorld: () => EW,
-       packMat4IntoF32WithOffset: () => mW
-     })
+         ShaderLanguage: () => oC
+       }),
+       function(CC) {
+         CC[CC.GLSL = 0] = "GLSL", CC[CC.WGSL = 1] = "WGSL"
+       }(oC || (oC = {}))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L6)

```diff
-   64486: (WW, iW, OW) => {
-     function mW(WW) {
-       return WW.features.has("timestamp-query")
+   65051: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       postprocessVertexShader: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "postprocessVertexShader",
+       PC = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L7` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L30) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L7)

```diff
-   64490: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       for (const OW of WW._frameGraph._tasks)
-         if (OW?._config && OW._colorAttachment && (OW._config.rt === iW.scRT || OW._config.rst === iW.scRT)) return OW
+   65094: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       WorldCodeAiOutOfUsage: () => KC
+     });
+     var oC = lC(1312),
+       aC = lC(3221),
+       PC = lC(1700),
+       AC = lC(1431);
+ 
+     function KC(CC) {
+       let {
+         onGetSuperRank: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, oC.E)(), KC = (0, aC.r)(Date.now()), LC = lC(KC.nameKey);
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/679.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/679.js#L4-L6)

```diff
-   64497: (WW, iW, OW) => {
-     OW.d(iW, {
-       createShadowTask: () => NW
+   65113: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       particlesPixelShader: () => xC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L74` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L34) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L74)

```diff
-     var mW = null;
- 
-     function EW(WW) {
-       return mW?.get(WW)
-     }
- 
-     function NW(WW, iW) {
-       const OW = new Set;
-       0;
-       const mW = {
-         name: "nZ",
-         engine: WW,
-         rb: iW,
-         _passes: [],
-         async _preload() {
-           const WW = [];
- ... (51 more removed lines; see GitHub link above)
+     var oC = lC(42376),
+       aC = lC(54917),
+       PC = lC(54925),
+       AC = lC(55e3),
+       KC = lC(54976),
+       LC = lC(54832),
+       vC = lC(54769),
+       bC = lC(54980),
+       cC = lC(55002),
+       hC = lC(55004),
+       kC = lC(55033),
+       QC = lC(55036);
+     const rC = "geometryRenderingFragment",
+       yC = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     oC.d.IncludesShadersStore[rC] || (oC.d.IncludesShadersStore[rC] = yC);
+     const iC = {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/680.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/680.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/680.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/680.js#L4-L9)

```diff
-   64503: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       A: () => wW,
-       B: () => ZW,
-       C: () => tW,
-       X: () => xW
+   65143: (CC, DC, lC) => {
+     lC.d(DC, {
+       allocateF64Mat4: () => aC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L11-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/680.js#L8) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/680.js#L11-L12)

```diff
-     var mW = OW(53885),
-       EW = (WW, iW) => WW.order - iW.order;
+     var oC = lC(54585);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L14-L15` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/680.js#L10-L11) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/680.js#L14-L15)

```diff
-     function NW(WW, iW, OW) {
-       WW.pendingDisposers.set(iW, OW)
+     function aC() {
+       return new oC.c(16)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L17-L289` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/680.js#L13) · [Before (L17-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/680.js#L17-L289)

```diff
- 
-     function PW(WW, iW, OW) {
-       OW && WW.pendingDisposers.get(iW) === OW && WW.pendingDisposers.delete(iW)
-     }
-     var LW = null,
-       cW = null;
- 
-     function wW(WW, iW, OW, mW) {
-       if (!iW || OW.material !== iW) return mW ?? Promise.resolve();
-       const EW = ZW(WW, iW._buildGroup, OW);
-       return mW ? Promise.all([mW, EW]).then((() => {})) : EW
-     }
- 
-     function tW(WW, iW, OW) {
-       let mW = OW;
-       for (const EW of iW) {
- ... (257 more removed lines; see GitHub link above)
+     aC["@@MAT4_STORAGE_F64@@"] = !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/681.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/681.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/681.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/681.js#L4)

```diff
-   64531: (WW, iW, OW) => {
+   65145: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/681.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/681.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => PW
+       applyLightFoOffset: () => AC,
+       getFloatingOriginOffset: () => aC,
+       lightFoVersion: () => PC,
+       wrapRenderableForFO: () => KC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L14` → after: `L11-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/681.js#L11-L57) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/681.js#L8-L14)

```diff
-     var mW = OW(41392);
-     const EW = "postprocessVertexShader",
-       NW = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(54588);
+ 
+     function aC(CC) {
+       const DC = CC.camera;
+       if (!DC) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const lC = DC.worldMatrix;
+       return {
+         x: lC[12],
+         y: lC[13],
+         z: lC[14]
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/682.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/682.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/682.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/682.js#L4)

```diff
-   64554: (WW, iW, OW) => {
+   65148: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC, aC, PC, AC) {
+       const KC = DC,
+         LC = oC,
+         vC = lC;
+       CC[vC + 0] = KC[LC + 0], CC[vC + 1] = KC[LC + 1], CC[vC + 2] = KC[LC + 2], CC[vC + 3] = KC[LC + 3], CC[vC + 4] = KC[LC + 4], CC[vC + 5] = KC[LC + 5], CC[vC + 6] = KC[LC + 6], CC[vC + 7] = KC[LC + 7], CC[vC + 8] = KC[LC + 8], CC[vC + 9] = KC[LC + 9], CC[vC + 10] = KC[LC + 10 … [truncated]
+     }
+ 
+     function aC(CC) {
+       return (DC, lC, aC, PC) => {
+         const AC = CC.camera;
+         if (!AC) return void oC(DC, lC, aC, PC, 0, 0, 0);
+         const KC = AC.worldMatrix;
+         oC(DC, lC, aC, PC, KC[12], KC[13], KC[14])
+       }
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L6-L15` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L23) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/682.js#L6-L15)

```diff
-       lod3DPixelShader: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "lod3DPixelShader",
-       NW = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
+       makePackMeshWorld: () => aC,
+       packMat4IntoF32WithOffset: () => oC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/683.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/683.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330)

#### 1. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/683.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/683.js#L4)

```diff
-   64561: (WW, iW, OW) => {
+   65154: (CC, DC, lC) => {
+     function oC(CC) {
+       return CC.features.has("timestamp-query")
+     }
+ 
+     function aC(CC) {
+       return oC(CC) ? {
+         device: CC,
+         markerPipeline: CC.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: CC.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/683.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/683.js#L6-L15)

```diff
-       lodCubePixelShader: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "lodCubePixelShader",
-       NW = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
+       createGpuFrameTimer: () => aC,
+       destroyGpuFrameTimer: () => LC,
+       gpuFrameTimerBegin: () => PC,
+       gpuFrameTimerEnd: () => AC,
+       gpuFrameTimerResolve: () => KC,
+       gpuTimingSupportedFor: () => oC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/684.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/684.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/684.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/684.js#L4)

```diff
-   64565: (WW, iW, OW) => {
+   65160: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       for (const lC of CC._frameGraph._tasks)
+         if (lC?._config && lC._colorAttachment && (lC._config.rt === DC.scRT || lC._config.rst === DC.scRT)) return lC
+     }
+ 
+     function aC(CC, DC) {
+       const lC = CC._renderingContexts[CC._renderingContexts.length - 1];
+       if (!lC?._frameGraph) return;
+       const aC = oC(DC, CC);
+       if (!aC) return;
+       if (1 === CC.msaaSamples) return void(aC._config.clr = !1);
+       const PC = aC.enabled;
+       aC._config.clr = !0, aC.enabled = !1, DC._beforeRender.unshift((() => {
+         const DC = oC(lC, CC),
+           AC = DC?._config.rst === CC.scRT && DC._config.rt._colorView;
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/684.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/684.js#L6-L15)

```diff
-       lodPixelShader: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "lodPixelShader",
-       NW = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
+       configureSwapchainOverlayScene: () => aC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/685.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/685.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83)

#### 1. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/685.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/685.js#L4-L6)

```diff
-   64572: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       lod3DPixelShaderWGSL: () => PW
+   65168: (CC, DC, lC) => {
+     lC.d(DC, {
+       createShadowTask: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L14)

```diff
-     var mW = OW(41392);
-     const EW = "lod3DPixelShader",
-       NW = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = null;
+ 
+     function aC(CC) {
+       return oC?.get(CC)
+     }
+ 
+     function PC(CC, DC) {
+       const lC = new Set;
+       0;
+       const oC = {
+         name: "Bc",
+         engine: CC,
+         mr: DC,
+         _passes: [],
+         async _preload() {
+           const CC = [];
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/686.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/686.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/686.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/686.js#L4)

```diff
-   64578: (WW, iW, OW) => {
+   65176: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/686.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/686.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => PW
+       A: () => vC,
+       B: () => cC,
+       C: () => bC,
+       X: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/686.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/686.js#L8-L14)

```diff
-     var mW = OW(41392);
-     const EW = "lodCubePixelShader",
-       NW = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(54572),
+       aC = (CC, DC) => CC.order - DC.order;
+ 
+     function PC(CC, DC, lC) {
+       CC.pendingDisposers.set(DC, lC)
+     }
+ 
+     function AC(CC, DC, lC) {
+       lC && CC.pendingDisposers.get(DC) === lC && CC.pendingDisposers.delete(DC)
+     }
+     var KC = null,
+       LC = null;
+ 
+     function vC(CC, DC, lC, oC) {
+       if (!DC || lC.material !== DC) return oC ?? Promise.resolve();
+       const aC = cC(CC, DC._buildGroup, lC);
+ ... (262 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/687.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/687.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/687.js#L4)

```diff
-   64583: (WW, iW, OW) => {
+   65200: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/687.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/687.js#L6)

```diff
-       lodPixelShaderWGSL: () => PW
+       postprocessVertexShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/687.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/687.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "lodPixelShader",
-       NW = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "postprocessVertexShader",
+       PC = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/688.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/688.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/688.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/688.js#L4)

```diff
-   64585: (WW, iW, OW) => {
+   65216: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/688.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/688.js#L6)

```diff
-       passPixelShaderWGSL: () => PW
+       lod3DPixelShader: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "passPixelShader",
-       NW = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lod3DPixelShader",
+       PC = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/689.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/689.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/689.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/689.js#L4)

```diff
-   64588: (WW, iW, OW) => {
+   65218: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/689.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/689.js#L6)

```diff
-       passPixelShader: () => PW
+       lodCubePixelShader: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/689.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8070528822ca6ba3ba6e286b4040952038bb8ea88f63bfe6ac1b3c8479d7a5dd) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/689.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/689.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "passPixelShader",
-       NW = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lodCubePixelShader",
+       PC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/690.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/690.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/690.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/690.js#L4)

```diff
-   64592: (WW, iW, OW) => {
+   65226: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/690.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/690.js#L6)

```diff
-       passCubePixelShaderWGSL: () => PW
+       lodPixelShader: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e6ed840522c90cc62d46ef5493d4552d57a4837c482c4db6df5a54b9a343ff6a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/690.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/690.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "passCubePixelShader",
-       NW = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lodPixelShader",
+       PC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/691.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/691.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/691.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/691.js#L4)

```diff
-   64598: (WW, iW, OW) => {
+   65232: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/691.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/691.js#L6)

```diff
-       passCubePixelShader: () => PW
+       lod3DPixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/691.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0ee652ea6dad9a88abac114f2e389c1a42b6ebfe8041cd11019178207e23a3c1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/691.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/691.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "passCubePixelShader",
-       NW = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lod3DPixelShader",
+       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/692.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/692.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/692.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/692.js#L4)

```diff
-   64634: (WW, iW, OW) => {
+   65239: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/692.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/692.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => PW
+       lodCubePixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/692.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0c367688340219bb7c5d9a8441b63a654c95b57d5e8c16f7ce21b25a3f745d6d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/692.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/692.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "fxaaPixelShader",
-       NW = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lodCubePixelShader",
+       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/693.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/693.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/693.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/693.js#L4)

```diff
-   64641: (WW, iW, OW) => {
+   65243: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/693.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/693.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => PW
+       lodPixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/693.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3e92fb2c421d0d932d85862bddc403cd9345ea0f3ca23b602567680ef60f71a7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/693.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/693.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "fxaaVertexShader",
-       NW = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "lodPixelShader",
+       PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/694.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/694.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/694.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/694.js#L4)

```diff
-   64650: (WW, iW, OW) => {
+   65246: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/694.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/694.js#L6)

```diff
-       fxaaPixelShader: () => PW
+       passPixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/694.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-439f5de3b648275ad91fba71407ae9d0211c1af38a4ff200745a6cb33c3cc1bc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/694.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/694.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "fxaaPixelShader",
-       NW = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376);
+     const aC = "passPixelShader",
+       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/695.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/695.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/695.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/695.js#L4)

```diff
-   64659: (WW, iW, OW) => {
+   65249: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/695.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/695.js#L6)

```diff
-       fxaaVertexShader: () => PW
+       passPixelShader: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1649aa9d68259e7bd5130564d2af30494c819c5b4706bbb06ba8db2998bef36) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/695.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/695.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "fxaaVertexShader",
-       NW = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376);
+     const aC = "passPixelShader",
+       PC = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/696.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/696.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13)

#### 1. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/696.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/696.js#L4-L18)

```diff
-   64673: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     OW(54061), OW(54070);
-     const EW = "pbrUboDeclaration",
-       NW = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64686: (WW, iW, OW) => {
+   65257: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/696.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/696.js#L20)

```diff
-       pbrPixelShader: () => yO
+       passCubePixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/696.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-81d917b821a999f4a96b1392f156763df3238eb488960f39ab3ac91c6e8d0a13) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/696.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/696.js#L22-L242)

```diff
-     var mW = OW(41392),
-       EW = OW(54254),
-       NW = OW(54257),
-       PW = OW(54265),
-       LW = OW(54252);
-     const cW = "pbrFragmentDeclaration",
-       wW = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     mW.c.IncludesShadersStore[cW] || (mW.c.IncludesShadersStore[cW] = wW);
-     const tW = {
-       name: cW,
-       shader: wW
-     };
-     var ZW = OW(54061),
-       xW = OW(54070),
-       lW = OW(64673),
-       AW = OW(54116),
- ... (205 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "passCubePixelShader",
+       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/697.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/697.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/697.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/697.js#L4-L6)

```diff
-   64684: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
+   65259: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       passCubePixelShader: () => AC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/697.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-50498cf968f5261344cfbed89f0c8295b922cdccae868e269eb215f9dbd91b9c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/697.js#L8-L195)

```diff
-     var mW = OW(41392);
-     const EW = "harmonicsFunctions",
-       NW = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64739: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "hdrFilteringFunctions",
-       NW = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "passCubePixelShader",
+       PC = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/698.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/698.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/698.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/698.js#L4-L6)

```diff
-   64684: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
+   65279: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       fxaaPixelShaderWGSL: () => AC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/698.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-740b192e618f9743d3894d4aecd859df277a4ace342614be494134fce4a4cb73) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/698.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/698.js#L8-L115)

```diff
-     var mW = OW(41392);
-     const EW = "harmonicsFunctions",
-       NW = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64900: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     OW(54061), OW(54070);
-     const EW = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "fxaaPixelShader",
+       PC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/699.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/699.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/699.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/699.js#L4-L18)

```diff
-   64774: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     OW(54392), OW(54394);
-     const EW = "pbrUboDeclaration",
-       NW = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64791: (WW, iW, OW) => {
+   65283: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/699.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/699.js#L20)

```diff
-       pbrPixelShaderWGSL: () => jO
+       fxaaVertexShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/699.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5d06a84845be2e2be390f33942d0eaeb3c1300776f16bc4a7e1786f2851f0df) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/699.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/699.js#L22-L222)

```diff
-     var mW = OW(41392),
-       EW = OW(54586),
-       NW = OW(54588),
-       PW = OW(54592),
-       LW = OW(54392),
-       cW = OW(54394),
-       wW = OW(64774),
-       tW = OW(54432),
-       ZW = OW(64799),
-       xW = OW(54595),
-       lW = OW(54616);
-     const AW = "samplerFragmentAlternateDeclaration",
-       bW = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     mW.c.IncludesShadersStoreWGSL[AW] || (mW.c.IncludesShadersStoreWGSL[AW] = bW);
-     const jW = {
-       name: AW,
- ... (185 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "fxaaVertexShader",
+       PC = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/700.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/700.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/700.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/700.js#L4-L6)

```diff
-   64786: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
+   65286: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       fxaaPixelShader: () => AC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/700.js` (Changed code · before: `L8-L210` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-daa5034e629cdcd34d789d0efc343e71314e4c9c692192977938e32fa6c6b70c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/700.js#L8-L11) · [Before (L8-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/700.js#L8-L210)

```diff
-     var mW = OW(41392);
-     const EW = "harmonicsFunctions",
-       NW = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64840: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "hdrFilteringFunctions",
-       NW = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
- ... (187 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "fxaaPixelShader",
+       PC = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/701.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/701.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094)

#### 1. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/701.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/701.js#L4-L6)

```diff
-   64786: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
+   65295: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       fxaaVertexShader: () => AC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/701.js` (Changed code · before: `L8-L88` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f7336076fa8597cc94a8feddcd9f733a465a77746e46bd0223e558dc81a5a094) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/701.js#L8-L11) · [Before (L8-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/701.js#L8-L88)

```diff
-     var mW = OW(41392);
-     const EW = "harmonicsFunctions",
-       NW = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   64956: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     OW(54392), OW(54394);
-     const EW = "openpbrUboDeclaration",
- ... (65 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "fxaaVertexShader",
+       PC = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/702.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/702.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026)

#### 1. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L4)

```diff
-   64919: (WW, iW, OW) => {
+   65301: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L6)

```diff
-       c: () => PW
+       e: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrDielectricReflectance",
-       NW = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     var oC = lC(42376);
+     lC(54750), lC(54753);
+     const aC = "pbrUboDeclaration",
+       PC = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L17-L19)

```diff
-   64928: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
+   65317: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       pbrPixelShader: () => nl
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L21-L24` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L22-L29) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L21-L24)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrGeometryInfo",
-       NW = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(54917),
+       PC = lC(54925),
+       AC = lC(54932),
+       KC = lC(54910);
+     const LC = "pbrFragmentDeclaration",
+       vC = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     oC.d.IncludesShadersStore[LC] || (oC.d.IncludesShadersStore[LC] = vC);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L28-L37` → after: `L33-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L33-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L33-L44) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L28-L37)

```diff
-     }
-   },
-   64937: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "openpbrIblFunctions",
-       NW = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     };
+     var cC = lC(54750),
+       hC = lC(54753),
+       kC = lC(65301),
+       QC = lC(54792),
+       rC = lC(65324),
+       yC = lC(54938),
+       iC = lC(54945),
+       XC = lC(54969);
+     const RC = "samplerFragmentAlternateDeclaration",
+       EC = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     oC.d.IncludesShadersStore[RC] || (oC.d.IncludesShadersStore[RC] = EC);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L41-L50` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L48-L52) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L41-L50)

```diff
-     }
-   },
-   64950: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "openpbrSubsurfaceLayerData",
-       NW = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     };
+     var nC = lC(65331);
+     const wC = "pbrFragmentSamplersDeclaration",
+       uC = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     oC.d.IncludesShadersStore[wC] || (oC.d.IncludesShadersStore[wC] = uC);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L54-L63` → after: `L56-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L56-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L56-L82) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L54-L63)

```diff
-     }
-   },
-   64941: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "openpbrTransmissionLayerData",
-       NW = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     };
+     var SC = lC(54976),
+       BC = lC(55e3),
+       sC = lC(54832),
+       ZC = lC(55002),
+       UC = lC(54985),
+       TC = lC(54769),
+       dC = lC(65338),
+       MC = lC(65343),
+       IC = lC(65346),
+       eC = lC(54980),
+       qC = lC(54966),
+       tC = lC(65315),
+       FC = lC(54952),
+       JC = lC(65353),
+       OC = lC(65362),
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L65-L77` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L84-L89) · [Before (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L65-L77)

```diff
-       name: EW,
-       shader: NW
-     }
-   },
-   64900: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     OW(54061), OW(54070);
-     const EW = "openpbrUboDeclaration",
-       NW = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+         name: YC,
+         shader: NC
+       },
+       CD = "pbrBlockReflectivity",
+       DD = "struct reflectivityOutParams\n{float microSurface;float roughness;float diffuseRoughness;float reflectanceF0;vec3 reflectanceF90;vec3 colorReflectanceF0;vec3 colorReflectanceF90;\n#ifdef METALLICWORKFLOW\nvec3 surfaceAlbedo;float metallic;float specularWeight;vec3 die … [truncated]
+     oC.d.IncludesShadersStore[CD] || (oC.d.IncludesShadersStore[CD] = DD);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L79-L90` → after: `L91-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L91-L96) · [Before (L79-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L79-L90)

```diff
-       name: EW,
-       shader: NW
-     }
-   },
-   64915: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "sceneFragmentDeclaration",
-       NW = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+         name: CD,
+         shader: DD
+       },
+       oD = "pbrBlockAmbientOcclusion",
+       aD = "struct ambientOcclusionOutParams\n{vec3 ambientOcclusionColor;\n#if DEBUGMODE>0 && defined(AMBIENT)\nvec3 ambientOcclusionColorMap;\n#endif\n};ambientOcclusionOutParams ambientOcclusionBlock(\n#ifdef AMBIENT\nin vec3 ambientOcclusionColorMap_,\nin vec4 vAmbientInfos\n … [truncated]
+     oC.d.IncludesShadersStore[oD] || (oC.d.IncludesShadersStore[oD] = aD);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L92-L108` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L98-L103) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L92-L108)

```diff
-       name: EW,
-       shader: NW
-     }
-   },
-   64908: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       openpbrPixelShader: () => wO
-     });
-     var mW = OW(41392),
-       EW = OW(54254),
-       NW = OW(54257),
-       PW = OW(54265),
-       LW = OW(64915),
-       cW = OW(54252);
-     const wW = "openpbrFragmentDeclaration",
-       tW = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
- ... (1 more removed lines; see GitHub link above)
+         name: oD,
+         shader: aD
+       },
+       AD = "pbrBlockAlphaFresnel",
+       KD = "#ifdef ALPHAFRESNEL\n#if defined(ALPHATEST) || defined(ALPHABLEND)\nstruct alphaFresnelOutParams\n{float alpha;};\n#define pbr_inline\nalphaFresnelOutParams alphaFresnelBlock(\nin vec3 normalW,\nin vec3 viewDirectionW,\nin float alpha,\nin float microSurface\n)\n{alph … [truncated]
+     oC.d.IncludesShadersStore[AD] || (oC.d.IncludesShadersStore[AD] = KD);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L110-L124` → after: `L105-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L105-L110) · [Before (L110-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L110-L124)

```diff
-       name: wW,
-       shader: tW
-     };
-     var xW = OW(54061),
-       lW = OW(54070),
-       AW = OW(64900),
-       bW = OW(54116),
-       jW = OW(64694),
-       UW = OW(54270),
-       kW = OW(54277),
-       sW = OW(54297),
-       MW = OW(64700);
-     const KW = "openpbrFragmentSamplersDeclaration",
-       SW = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     mW.c.IncludesShadersStore[KW] || (mW.c.IncludesShadersStore[KW] = SW);
+         name: AD,
+         shader: KD
+       },
+       vD = "pbrBlockAnisotropic",
+       bD = "#ifdef ANISOTROPIC\nstruct anisotropicOutParams\n{float anisotropy;vec3 anisotropicTangent;vec3 anisotropicBitangent;vec3 anisotropicNormal;\n#if DEBUGMODE>0 && defined(ANISOTROPIC_TEXTURE)\nvec3 anisotropyMapData;\n#endif\n};\n#define pbr_inline\nanisotropicOutParams … [truncated]
+     oC.d.IncludesShadersStore[vD] || (oC.d.IncludesShadersStore[vD] = bD);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L126-L150` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L112-L117) · [Before (L126-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L126-L150)

```diff
-       name: KW,
-       shader: SW
-     };
-     var yW = OW(54308),
-       TW = OW(54343),
-       JW = OW(54166),
-       hW = OW(54347),
-       HW = OW(54322),
-       nW = OW(54093),
-       uW = OW(64706),
-       oW = OW(64714),
-       dW = OW(64723),
-       eW = OW(54314),
-       vW = OW(54291),
-       gW = OW(64684),
-       DW = OW(54283),
- ... (9 more removed lines; see GitHub link above)
+         name: vD,
+         shader: bD
+       },
+       hD = "pbrBlockReflection",
+       kD = "#ifdef REFLECTION\nstruct reflectionOutParams\n{vec4 environmentRadiance;vec3 environmentIrradiance;\n#ifdef REFLECTIONMAP_3D\nvec3 reflectionCoords;\n#else\nvec2 reflectionCoords;\n#endif\n#ifdef SS_TRANSLUCENCY\n#ifdef USESPHERICALFROMREFLECTIONMAP\n#if !defined(NOR … [truncated]
+     oC.d.IncludesShadersStore[hD] || (oC.d.IncludesShadersStore[hD] = kD);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L155-L157` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L122-L124) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L155-L157)

```diff
-       IW = "openpbrNormalMapFragmentFunctions",
-       aW = "#if defined(GEOMETRY_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)\n#endif\n#if defined(GEOMETRY_COAT_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMA … [truncated]
-     mW.c.IncludesShadersStore[IW] || (mW.c.IncludesShadersStore[IW] = aW);
+       rD = "pbrBlockSheen",
+       yD = "#ifdef SHEEN\nstruct sheenOutParams\n{float sheenIntensity;vec3 sheenColor;float sheenRoughness;\n#ifdef SHEEN_LINKWITHALBEDO\nvec3 surfaceAlbedo;\n#endif\n#if defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)\nfloat sheenAlbedoScaling;\n#endif\n#if defined(REF … [truncated]
+     oC.d.IncludesShadersStore[rD] || (oC.d.IncludesShadersStore[rD] = yD);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L159-L166` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L126-L131) · [Before (L159-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L159-L166)

```diff
-       name: IW,
-       shader: aW
-     };
-     var zW = OW(54306),
-       FW = OW(64919);
-     const QW = "openpbrConductorReflectance",
-       Wi = "#define pbr_inline\nReflectanceParams conductorReflectance(in vec3 baseColor,in vec3 specularColor,in float specularWeight)\n{ReflectanceParams outParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeight;o … [truncated]
-     mW.c.IncludesShadersStore[QW] || (mW.c.IncludesShadersStore[QW] = Wi);
+         name: rD,
+         shader: yD
+       },
+       XD = "pbrBlockClearcoat",
+       RD = "struct clearcoatOutParams\n{vec3 specularEnvironmentR0;float conservationFactor;vec3 clearCoatNormalW;vec2 clearCoatAARoughnessFactors;float clearCoatIntensity;float clearCoatRoughness;\n#ifdef REFLECTION\nvec3 finalClearCoatRadianceScaled;\n#endif\n#ifdef CLEARCOAT_T … [truncated]
+     oC.d.IncludesShadersStore[XD] || (oC.d.IncludesShadersStore[XD] = RD);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L171-L173` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L136-L138) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L171-L173)

```diff
-       Oi = "openpbrAmbientOcclusionFunctions",
-       mi = "float compute_specular_occlusion(const float n_dot_v,const float metallic,const float ambient_occlusion,const float roughness)\n{float specular_occlusion=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlu … [truncated]
-     mW.c.IncludesShadersStore[Oi] || (mW.c.IncludesShadersStore[Oi] = mi);
+       xD = "pbrBlockIridescence",
+       nD = "struct iridescenceOutParams\n{float iridescenceIntensity;float iridescenceIOR;float iridescenceThickness;vec3 specularEnvironmentR0;};\n#ifdef IRIDESCENCE\n#define pbr_inline\n#define inline\niridescenceOutParams iridescenceBlock(\nin vec4 vIridescenceParams\n,in floa … [truncated]
+     oC.d.IncludesShadersStore[xD] || (oC.d.IncludesShadersStore[xD] = nD);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L175-L182` → after: `L140-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L140-L145) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L175-L182)

```diff
-       name: Oi,
-       shader: mi
-     };
-     var Ni = OW(64928),
-       Pi = OW(64937);
-     const Li = "openpbrVolumeFunctions",
-       ci = "struct OpenPBRHomogeneousVolume {vec3 extinction_coeff; \nvec3 ss_albedo; \nvec3 multi_scatter_color; \nvec3 absorption_coeff; \nvec3 scatter_coeff; \nfloat anisotropy; };OpenPBRHomogeneousVolume computeOpenPBRTransmissionVolume(\nin vec3 transmission_color,\nin float … [truncated]
-     mW.c.IncludesShadersStore[Li] || (mW.c.IncludesShadersStore[Li] = ci);
+         name: xD,
+         shader: nD
+       },
+       uD = "pbrBlockSubSurface",
+       jD = "struct subSurfaceOutParams\n{vec3 specularEnvironmentReflectance;\n#ifdef SS_REFRACTION\nvec3 finalRefraction;vec3 surfaceAlbedo;\n#ifdef SS_LINKREFRACTIONTOTRANSPARENCY\nfloat alpha;\n#endif\nfloat refractionOpacity;\n#endif\n#ifdef SS_TRANSLUCENCY\nvec3 transmittanc … [truncated]
+     oC.d.IncludesShadersStore[uD] || (oC.d.IncludesShadersStore[uD] = jD);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L187-L191` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L150-L153) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L187-L191)

```diff
-     var ti = OW(54352),
-       Zi = OW(64756);
-     const xi = "openpbrNormalMapFragment",
-       li = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(GEOMETRY_NORMAL)\nfloat normalScale=vGeometryNormalInfos.y;\n#else\nfloat n … [truncated]
-     mW.c.IncludesShadersStore[xi] || (mW.c.IncludesShadersStore[xi] = li);
+     var BD = lC(54957);
+     const sD = "pbrBlockReflectance0",
+       ZD = "float reflectanceF0=reflectivityOut.reflectanceF0;vec3 specularEnvironmentR0=reflectivityOut.colorReflectanceF0;vec3 specularEnvironmentR90=reflectivityOut.colorReflectanceF90;\n#ifdef ALPHAFRESNEL\nfloat reflectance90=fresnelGrazingReflectance(reflectanceF0);specular … [truncated]
+     oC.d.IncludesShadersStore[sD] || (oC.d.IncludesShadersStore[sD] = ZD);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L196-L198` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L158-L160) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L196-L198)

```diff
-       bi = "openpbrBlockNormalFinal",
-       ji = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
-     mW.c.IncludesShadersStore[bi] || (mW.c.IncludesShadersStore[bi] = ji);
+       TD = "pbrClusteredLightingFunctions",
+       dD = "#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\n#include<clusteredLightingFunctions>\n#define inline\nlightingInfo computeClusteredLighting(\nsampler2D lightDataTexture,\nsampler2D tileMaskTexture,\nvec4 lightData,\nivec2 sliceRange,\nvec3 V,\nvec3 N,\nvec3 posW, … [truncated]
+     oC.d.IncludesShadersStore[TD] || (oC.d.IncludesShadersStore[TD] = dD);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L200-L205` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L162-L170) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L200-L205)

```diff
-         name: bi,
-         shader: ji
-       },
-       ki = "openpbrBaseLayerData",
-       si = "vec3 base_color=vec3(0.8);float base_metalness=0.0;float base_diffuse_roughness=0.0;float specular_weight=1.0;float specular_roughness=0.3;vec3 specular_color=vec3(1.0);float specular_roughness_anisotropy=0.0;float specular_ior=1.5;float alpha=1.0;vec2 geometry_tangen … [truncated]
-     mW.c.IncludesShadersStore[ki] || (mW.c.IncludesShadersStore[ki] = si);
+       name: TD,
+       shader: dD
+     };
+     var ID = lC(55004),
+       eD = lC(65376),
+       qD = lC(55012);
+     const tD = "pbrBlockNormalFinal",
+       FD = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
+     oC.d.IncludesShadersStore[tD] || (oC.d.IncludesShadersStore[tD] = FD);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L210-L214` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L175-L178) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L210-L214)

```diff
-     var Ki = OW(64941),
-       Si = OW(64950);
-     const Yi = "openpbrCoatLayerData",
-       yi = "float coat_weight=0.0;vec3 coat_color=vec3(1.0);float coat_roughness=0.0;float coat_roughness_anisotropy=0.0;float coat_ior=1.6;float coat_darkening=1.0;vec2 geometry_coat_tangent=vec2(1.0,0.0);\n#ifdef COAT_WEIGHT\nvec4 coatWeightFromTexture=TEXRD(coatWeightSampler,v … [truncated]
-     mW.c.IncludesShadersStore[Yi] || (mW.c.IncludesShadersStore[Yi] = yi);
+     var OD = lC(55024);
+     const VD = "pbrBlockLightmapInit",
+       HD = "#ifdef LIGHTMAP\nvec4 lightmapColor=TEXRD(lightmapSampler,vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor.rgb=fromRGBD(lightmapColor);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor.rgb=toLinearSpace(lightmapColor.rgb);\n#endif\nlightmapColor.rgb*=vLightmapIn … [truncated]
+     oC.d.IncludesShadersStore[VD] || (oC.d.IncludesShadersStore[VD] = HD);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L219-L221` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L183-L185) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L219-L221)

```diff
-       Ji = "openpbrThinFilmLayerData",
-       Hi = "#ifdef THIN_FILM\nfloat thin_film_weight=vThinFilmWeight;float thin_film_thickness=vThinFilmThickness.r*1000.0; \nfloat thin_film_ior=vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nfloat thinFilmWeightFromTexture=TEXRD(thinFilmWeightSampler,vThinFilmWeightUV+uvOffset).r*vThi … [truncated]
-     mW.c.IncludesShadersStore[Ji] || (mW.c.IncludesShadersStore[Ji] = Hi);
+       mD = "pbrBlockGeometryInfo",
+       fD = "float NdotVUnclamped=dot(normalW,viewDirectionW);float NdotV=absEps(NdotVUnclamped);float alphaG=convertRoughnessToAverageSlope(roughness);vec2 AARoughnessFactors=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#endif\n#if define … [truncated]
+     oC.d.IncludesShadersStore[mD] || (oC.d.IncludesShadersStore[mD] = fD);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L226-L228` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L190-L192) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L226-L228)

```diff
-       ui = "openpbrFuzzLayerData",
-       oi = "float fuzz_weight=0.0;vec3 fuzz_color=vec3(1.0);float fuzz_roughness=0.0;\n#ifdef FUZZ\n#ifdef FUZZ_WEIGHT\nvec4 fuzzWeightFromTexture=TEXRD(fuzzWeightSampler,vFuzzWeightUV+uvOffset);\n#endif\n#ifdef FUZZ_COLOR\nvec4 fuzzColorFromTexture=TEXRD(fuzzColorSampler,vFuzzCo … [truncated]
-     mW.c.IncludesShadersStore[ui] || (mW.c.IncludesShadersStore[ui] = oi);
+       gD = "pbrBlockReflectance",
+       zD = "#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)\nvec3 baseSpecularEnvironmentReflectance=getReflectanceFromBRDFLookup(vec3(reflectanceF0),reflectivityOut.reflectanceF90,environmentBrdf);\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\ … [truncated]
+     oC.d.IncludesShadersStore[gD] || (oC.d.IncludesShadersStore[gD] = zD);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L233-L235` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L197-L199) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L233-L235)

```diff
-       ei = "openpbrAmbientOcclusionData",
-       vi = "vec3 ambient_occlusion=vec3(1.0);float specular_ambient_occlusion=1.0;float coat_specular_ambient_occlusion=1.0;\n#ifdef AMBIENT_OCCLUSION\nvec3 ambientOcclusionFromTexture=TEXRD(ambientOcclusionSampler,vAmbientOcclusionUV+uvOffset).rgb;ambient_occlusion=vec3(ambientO … [truncated]
-     mW.c.IncludesShadersStore[ei] || (mW.c.IncludesShadersStore[ei] = vi);
+       ND = "pbrBlockDirectLighting",
+       pD = "vec3 diffuseBase=vec3(0.,0.,0.);\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmissionBase=vec3(0.,0.,0.);\n#endif\n#ifdef SPECULARTERM\nvec3 specularBase=vec3(0.,0.,0.);\n#endif\n#ifdef CLEARCOAT\nvec3 clearCoatBase=vec3(0.,0.,0.);\n#endif\n#ifdef SHEEN\nvec3 sheenBase=v … [truncated]
+     oC.d.IncludesShadersStore[ND] || (oC.d.IncludesShadersStore[ND] = pD);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L240-L250` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L204-L207) · [Before (L240-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L240-L250)

```diff
-     var Di = OW(54368);
-     const Vi = "openpbrBackgroundTransmission",
-       fi = "vec4 slab_translucent_background=vec4(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{float refractionLOD=min(transmission_roughness,0.8)*vBackgroundRefractionInfos.x;float lodTexelSize=pow(2.0,refractionLOD-vBackgroundRefractionInfos.x);\n#ifdef DISPERSION\n{\n#ifdef RE … [truncated]
-     mW.c.IncludesShadersStore[Vi] || (mW.c.IncludesShadersStore[Vi] = fi);
-     const Ci = {
-         name: Vi,
-         shader: fi
-       },
-       Xi = "openpbrEnvironmentLighting",
-       Bi = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvec3 coatAbsorption=vec3(1.0);float coatIblFresnel=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);float hemisphere_avg_fresnel=coatReflectance. … [truncated]
-     mW.c.IncludesShadersStore[Xi] || (mW.c.IncludesShadersStore[Xi] = Bi);
+     var Dl = lC(55027);
+     const ll = "pbrBlockFinalLitComponents",
+       ol = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvec3 baseSpecularEnergyConservationFactor=getEnergyConservationFactor(vec3(reflectanceF0),environmentBrdf);vec3 coloredEnergyConservationFactor=getEnergyConservationFacto … [truncated]
+     oC.d.IncludesShadersStore[ll] || (oC.d.IncludesShadersStore[ll] = ol);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L255-L257` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L212-L214) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L255-L257)

```diff
-       Ri = "openpbrDirectLightingInit",
-       Gi = "#ifdef LIGHT{X}\npreLightingInfo preInfo{X};preLightingInfo preInfoCoat{X};vec4 lightColor{X}=light{X}.vLightDiffuse;float shadow{X}=1.;\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\n#define CUS … [truncated]
-     mW.c.IncludesShadersStore[Ri] || (mW.c.IncludesShadersStore[Ri] = Gi);
+       Pl = "pbrBlockFinalUnlitComponents",
+       Al = "vec3 finalDiffuse=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nfinalDi … [truncated]
+     oC.d.IncludesShadersStore[Pl] || (oC.d.IncludesShadersStore[Pl] = Al);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L262-L264` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L219-L221) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L262-L264)

```diff
-       ai = "openpbrDirectLighting",
-       ri = "#ifdef LIGHT{X}\n{vec3 slab_diffuse=vec3(0.,0.,0.);vec3 slab_translucent=vec3(0.,0.,0.);vec3 slab_glossy=vec3(0.,0.,0.);float specularFresnel=0.0;vec3 specularColoredFresnel=vec3(0.,0.,0.);vec3 slab_metal=vec3(0.,0.,0.);vec3 slab_coat=vec3(0.,0.,0.);float coatFresnel= … [truncated]
-     mW.c.IncludesShadersStore[ai] || (mW.c.IncludesShadersStore[ai] = ri);
+       Ll = "pbrBlockFinalColorComposition",
+       vl = "vec4 finalColor=vec4(\n#ifndef UNLIT\n#ifdef REFLECTION\nfinalIrradiance +\n#endif\n#ifdef SPECULARTERM\nfinalSpecularScaled +\n#endif\n#ifdef SHEEN\nfinalSheenScaled +\n#endif\n#ifdef CLEARCOAT\nfinalClearCoatScaled +\n#endif\n#ifdef REFLECTION\nfinalRadianceScaled + … [truncated]
+     oC.d.IncludesShadersStore[Ll] || (oC.d.IncludesShadersStore[Ll] = vl);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L269-L274` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L226-L231) · [Before (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L269-L274)

```diff
-     var Fi = OW(54377),
-       Qi = OW(54380),
-       WO = OW(64763);
-     const iO = "openpbrBlockPrePass",
-       OO = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
-     mW.c.IncludesShadersStore[iO] || (mW.c.IncludesShadersStore[iO] = OO);
+     var cl = lC(55033),
+       hl = lC(55036),
+       kl = lC(65380);
+     const Ql = "pbrBlockPrePass",
+       rl = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
+     oC.d.IncludesShadersStore[Ql] || (oC.d.IncludesShadersStore[Ql] = rl);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/702.js` (Changed code · before: `L279-L285` → after: `L236-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-584d19e9412384a0ae47ea291d48444cb4017fd143c40dcbf8e80a8698385026) · [After (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/702.js#L236-L242) · [Before (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/702.js#L279-L285)

```diff
-     var EO = OW(54388),
-       NO = OW(64766);
-     const PO = "openpbrPixelShader",
-       LO = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
-     mW.c.ShadersStore[PO] || (mW.c.ShadersStore[PO] = LO);
-     const cO = [EW.b, NW.c, PW.c, LW.d, cW.b, ZW, xW.c, lW.d, AW.e, bW.d, jW.e, UW.d, kW.b, sW.d, MW.d, YW, yW.c, TW.b, JW.b, hW.c, HW.b, nW.b, uW.e, oW.e, dW.e, eW.e, vW.e, gW.e, DW.c, VW.d, pW.b, fW.d, CW.b, XW.d, BW.c, GW, rW, zW.c, FW.c, ii, Ei, Ni.b, Pi.d, wi, ti.b, Zi.e, Ai … [truncated]
-     for (const tO of cO) mW.c.IncludesShadersStore[tO.name] || (mW.c.IncludesShadersStore[tO.name] = tO.shader);
+     var il = lC(55038),
+       Xl = lC(65384);
+     const Rl = "pbrPixelShader",
+       El = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(BUMP) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#if … [truncated]
+     oC.d.ShadersStore[Rl] || (oC.d.ShadersStore[Rl] = El);
+     const xl = [aC.d, PC.d, AC.b, KC.c, bC, cC.d, hC.d, kC.e, QC.d, rC.c, yC.d, iC.d, XC.c, xC, nC.c, jC, SC.d, BC.e, sC.d, ZC.d, UC.e, TC.e, dC.b, MC.c, IC.d, eC.c, qC.c, tC.e, FC.b, JC.e, OC.b, VC.c, HC.b, WC.c, mC.e, fC.c, GC.e, gC.e, zC.e, pC, lD, PD, LD, cD, QD, iD, ED, wD,  … [truncated]
+     for (const wl of xl) oC.d.IncludesShadersStore[wl.name] || (oC.d.IncludesShadersStore[wl.name] = wl.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/703.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/703.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986)

#### 1. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L4)

```diff
-   64971: (WW, iW, OW) => {
+   65315: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrDielectricReflectance",
-       NW = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "harmonicsFunctions",
+       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L17)

```diff
-   64980: (WW, iW, OW) => {
+   65366: (CC, DC, lC) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L19)

```diff
-       d: () => PW
+       b: () => AC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L21-L24)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrGeometryInfo",
-       NW = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "hdrFilteringFunctions",
+       PC = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L30)

```diff
-   64984: (WW, iW, OW) => {
+   65343: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L32)

```diff
-       e: () => PW
+       c: () => AC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L34-L37)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrIblFunctions",
-       NW = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "importanceSampling",
+       PC = "vec3 hemisphereCosSample(vec2 u) {float phi=2.*PI*u.x;float cosTheta2=1.-u.y;float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}\nvec3 hemisphereImportanceSampleDggx(vec2 u,float a) {float phi=2. … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L43)

```diff
-   64995: (WW, iW, OW) => {
+   65307: (CC, DC, lC) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L45)

```diff
-       b: () => PW
+       c: () => AC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L47-L50)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrSubsurfaceLayerData",
-       NW = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "pbrBRDFFunctions",
+       PC = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L56)

```diff
-   64993: (WW, iW, OW) => {
+   65380: (CC, DC, lC) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L58)

```diff
-       c: () => PW
+       e: () => AC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L60-L63)

```diff
-     var mW = OW(41392);
-     const EW = "openpbrTransmissionLayerData",
-       NW = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "pbrBlockImageProcessing",
+       PC = "#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)\n#if !defined(SKIPFINALCOLORCLAMP)\nfinalColor.rgb=clamp(finalColor.rgb,0.,30.0);\n#endif\n#else\nfinalColor=applyImageProcessing(finalColor);\n#endif\nfinalColor.a*=visibility;\n#ifdef PREMULTIPLYALPHA … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L69)

```diff
-   64956: (WW, iW, OW) => {
+   65376: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L71)

```diff
-       b: () => PW
+       c: () => AC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L73-L77` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L73-L76) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L73-L77)

```diff
-     var mW = OW(41392);
-     OW(54392), OW(54394);
-     const EW = "openpbrUboDeclaration",
-       NW = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     mW.c.IncludesShadersStoreWGSL[EW] || (mW.c.IncludesShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "pbrBlockNormalGeometric",
+       PC = "vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);\n#ifdef NORMAL\nvec3 normalW=normalize(vNormalW);\n#else\nvec3 normalW=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#endif\nvec3 geometricNormalW=normalW;\n#if defined(TWOSIDEDLIGHTING … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L83-L85` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L82-L84) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L83-L85)

```diff
-   64963: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       openpbrPixelShaderWGSL: () => LO
+   65384: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L87-L101` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L86-L89) · [Before (L87-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L87-L101)

```diff
-     var mW = OW(41392),
-       EW = OW(54586),
-       NW = OW(54588),
-       PW = OW(54592),
-       LW = OW(54392),
-       cW = OW(54394),
-       wW = OW(64956),
-       tW = OW(54432),
-       ZW = OW(64799),
-       xW = OW(54595),
-       lW = OW(54616),
-       AW = OW(64807);
-     const bW = "openpbrFragmentSamplersDeclaration",
-       jW = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     mW.c.IncludesShadersStoreWGSL[bW] || (mW.c.IncludesShadersStoreWGSL[bW] = jW);
+     var oC = lC(42376);
+     const aC = "pbrDebug",
+       PC = "#if DEBUGMODE>0\nif (vClipSpacePosition.x/vClipSpacePosition.w>=vDebugMode.x) {\n#if DEBUGMODE==1\ngl_FragColor.rgb=vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ngl_FragColor.rgb=vNormalW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif  … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L105-L137` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L93-L102) · [Before (L105-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L105-L137)

```diff
-     };
-     var kW = OW(54624),
-       sW = OW(54641),
-       MW = OW(54478),
-       KW = OW(54648),
-       SW = OW(54633),
-       YW = OW(54407),
-       yW = OW(64810),
-       TW = OW(64812),
-       JW = OW(64814),
-       hW = OW(54629),
-       HW = OW(54610),
-       nW = OW(64786),
-       uW = OW(54599),
-       oW = OW(64823),
-       dW = OW(64831),
- ... (17 more removed lines; see GitHub link above)
+     }
+   },
+   65362: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "pbrDirectLightingFalloffFunctions",
+       PC = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L141-L153` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L106-L115) · [Before (L141-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L141-L153)

```diff
-     };
-     var IW = OW(54618),
-       aW = OW(64971);
-     const rW = "openpbrConductorReflectance",
-       zW = "#define pbr_inline\nfn conductorReflectance(baseColor: vec3f,specularColor: vec3f,specularWeight: f32)->ReflectanceParams\n{var outParams: ReflectanceParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeigh … [truncated]
-     mW.c.IncludesShadersStoreWGSL[rW] || (mW.c.IncludesShadersStoreWGSL[rW] = zW);
-     const FW = {
-         name: rW,
-         shader: zW
-       },
-       QW = "openpbrAmbientOcclusionFunctions",
-       Wi = "fn compute_specular_occlusion(n_dot_v: f32,metallic: f32,ambient_occlusion: f32,roughness: f32)->f32\n{let specular_occlusion: f32=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlusion,1.0,metallic*squar … [truncated]
-     mW.c.IncludesShadersStoreWGSL[QW] || (mW.c.IncludesShadersStoreWGSL[QW] = Wi);
+     }
+   },
+   65371: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "pbrDirectLightingFunctions",
+       PC = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{vec3 diffuse;\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmission;\n#endif\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef CLEARCOAT\nvec4 clearCoat;\n#endif\n#ifdef SHEEN\nvec3 sheen;\n#endif\n};float adjus … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L157-L162` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L119-L129) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L157-L162)

```diff
-     };
-     var Oi = OW(64980),
-       mi = OW(64984);
-     const Ei = "openpbrVolumeFunctions",
-       Ni = "struct OpenPBRHomogeneousVolume {extinction_coeff: vec3f, \nss_albedo: vec3f, \nmulti_scatter_color: vec3f, \nabsorption_coeff: vec3f, \nscatter_coeff: vec3f, \nanisotropy: f32, };fn computeOpenPBRTransmissionVolume(\ntransmission_color: vec3f,\ntransmission_depth: f3 … [truncated]
-     mW.c.IncludesShadersStoreWGSL[Ei] || (mW.c.IncludesShadersStoreWGSL[Ei] = Ni);
+     }
+   },
+   65353: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     lC(54952);
+     const aC = "pbrDirectLightingSetupFunctions",
+       PC = "struct preLightingInfo\n{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;\n#ifdef IRIDESCENCE … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L166-L185` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L133-L143) · [Before (L166-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L166-L185)

```diff
-     };
-     var Li = OW(54655),
-       ci = OW(64876);
-     const wi = "openpbrNormalMapFragment",
-       ti = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(GEOMETRY_NORMAL)\nvar normalScale: f32=uniforms.vGeometryNormalI … [truncated]
-     mW.c.IncludesShadersStoreWGSL[wi] || (mW.c.IncludesShadersStoreWGSL[wi] = ti);
-     const Zi = {
-         name: wi,
-         shader: ti
-       },
-       xi = "openpbrBlockNormalFinal",
-       li = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
-     mW.c.IncludesShadersStoreWGSL[xi] || (mW.c.IncludesShadersStoreWGSL[xi] = li);
-     const Ai = {
-         name: xi,
-         shader: li
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   65324: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(42376);
+     lC(54792);
+     const aC = "pbrFragmentExtraDeclaration",
+       PC = "varying vec3 vPositionW;\n#if DEBUGMODE>0\nvarying vec4 vClipSpacePosition;\n#endif\n#include<mainUVVaryingDeclaration>[1..7]\n#ifdef NORMAL\nvarying vec3 vNormalW;\n#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)\nvarying vec3 vEnvironment … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L189-L215` → after: `L147-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L147-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L147-L156) · [Before (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L189-L215)

```diff
-     };
-     var ki = OW(64993),
-       si = OW(64995);
-     const Mi = "openpbrCoatLayerData",
-       Ki = "var coat_weight: f32=0.0f;var coat_color: vec3f=vec3f(1.0f);var coat_roughness: f32=0.0f;var coat_roughness_anisotropy: f32=0.0f;var coat_ior: f32=1.6f;var coat_darkening: f32=1.0f;var geometry_coat_tangent: vec2f=vec2f(1.0f,0.0f);\n#ifdef COAT_WEIGHT\nvar coatWeightF … [truncated]
-     mW.c.IncludesShadersStoreWGSL[Mi] || (mW.c.IncludesShadersStoreWGSL[Mi] = Ki);
-     const Si = {
-         name: Mi,
-         shader: Ki
-       },
-       Yi = "openpbrThinFilmLayerData",
-       yi = "#ifdef THIN_FILM\nvar thin_film_weight: f32=uniforms.vThinFilmWeight;var thin_film_thickness: f32=uniforms.vThinFilmThickness.r*1000.0f; \nvar thin_film_ior: f32=uniforms.vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nvar thinFilmWeightFromTexture: f32=TEXRD(thinFilmWeightSa … [truncated]
-     mW.c.IncludesShadersStoreWGSL[Yi] || (mW.c.IncludesShadersStoreWGSL[Yi] = yi);
-     const Ti = {
-         name: Yi,
-         shader: yi
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   65331: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "pbrFragmentReflectionDeclaration",
+       PC = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L219-L244` → after: `L160-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L160-L169) · [Before (L219-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L219-L244)

```diff
-     };
-     var ei = OW(54673);
-     const vi = "openpbrBackgroundTransmission",
-       gi = "var slab_translucent_background: vec4f=vec4f(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{let refractionLOD: f32=min(transmission_roughness,0.8)*uniforms.vBackgroundRefractionInfos.x;let lodTexelSize: f32=pow(2.0f,refractionLOD-uniforms.vBackgroundRefractionInfos.x);\ … [truncated]
-     mW.c.IncludesShadersStoreWGSL[vi] || (mW.c.IncludesShadersStoreWGSL[vi] = gi);
-     const Di = {
-         name: vi,
-         shader: gi
-       },
-       Vi = "openpbrEnvironmentLighting",
-       fi = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvar coatAbsorption=vec3f(1.0f);var coatIblFresnel: f32=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);let hemisphere_avg_fresnel: f32=coatRefle … [truncated]
-     mW.c.IncludesShadersStoreWGSL[Vi] || (mW.c.IncludesShadersStoreWGSL[Vi] = fi);
-     const Ci = {
-         name: Vi,
-         shader: fi
-       },
- ... (10 more removed lines; see GitHub link above)
+     }
+   },
+   65346: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "pbrHelperFunctions",
+       PC = "#define MINIMUMVARIANCE 0.0005\n#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\nfloat convertRoughnessToAverageSlope(float roughness)\n{return square(roughness)+MINIMUMVARIANCE;}\nfloat fresnelGrazingReflectance(float reflect … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L248-L255` → after: `L173-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L173-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L173-L182) · [Before (L248-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L248-L255)

```diff
-     };
-     var ai = OW(54682),
-       ri = OW(54691),
-       zi = OW(64883),
-       Fi = OW(54698);
-     const Qi = "openpbrBlockPrePass",
-       WO = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
-     mW.c.IncludesShadersStoreWGSL[Qi] || (mW.c.IncludesShadersStoreWGSL[Qi] = WO);
+     }
+   },
+   65374: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "pbrIBLFunctions",
+       PC = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/703.js` (Changed code · before: `L259-L266` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dfcd13b1d74b8efb8ed6067bee9b81bfaade3fe55982bb87102b8784fe3dc986) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/703.js#L186-L195) · [Before (L259-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/703.js#L259-L266)

```diff
-     };
-     var OO = OW(54702),
-       mO = OW(64886);
-     const EO = "openpbrPixelShader",
-       NO = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<openpbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n# … [truncated]
-     mW.c.ShadersStoreWGSL[EO] || (mW.c.ShadersStoreWGSL[EO] = NO);
-     const PO = [EW.d, NW.b, PW.e, LW.c, cW.c, wW.b, tW.d, ZW.e, xW.c, lW.c, AW.b, UW, kW.d, sW.d, MW.c, KW.d, SW.e, YW.e, yW.d, TW.d, JW.d, hW.e, HW.b, nW.e, uW.c, oW.b, dW.c, eW.d, vW.c, gW.d, DW.e, VW.c, pW.d, fW.c, BW, GW, IW.e, aW.e, FW, ii, Oi.d, mi.e, Pi, Li.b, ci.d, Zi, Ai … [truncated]
-     for (const cO of PO) mW.c.IncludesShadersStoreWGSL[cO.name] || (mW.c.IncludesShadersStoreWGSL[cO.name] = cO.shader);
+     }
+   },
+   65338: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "subSurfaceScatteringFunctions",
+       PC = "bool testLightingForSSS(float diffusionProfile)\n{return diffusionProfile<1.;}";
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/704.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/704.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/704.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/704.js#L4)

```diff
-   65017: (WW, iW, OW) => {
+   65315: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "harmonicsFunctions",
+       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65524: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L6` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/704.js#L46) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/704.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => PW
+       openpbrVertexShader: () => DD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/704.js` (Changed code · before: `L8-L11` → after: `L48-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-512ffb9e7f1bd508a4bb328e4cb3050fef2e93962423ca441a5835efb13074a6) · [After (L48-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/704.js#L48-L115) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/704.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "textureMergerPixelShader",
-       NW = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376);
+     const aC = "sceneVertexDeclaration",
+       PC = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     };
+     var KC = lC(54748);
+     const LC = "openpbrVertexDeclaration",
+       vC = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     oC.d.IncludesShadersStore[LC] || (oC.d.IncludesShadersStore[LC] = vC);
+     const bC = {
+       name: LC,
+       shader: vC
+     };
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/705.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/705.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/705.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/705.js#L4)

```diff
-   65021: (WW, iW, OW) => {
+   65390: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     lC(55048), lC(55054);
+     const aC = "pbrUboDeclaration",
+       PC = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65414: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/705.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/705.js#L6)

```diff
-       textureMergerPixelShader: () => PW
+       pbrPixelShaderWGSL: () => Ql
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/705.js` (Changed code · before: `L8-L11` → after: `L22-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df085ebc553e8c241566b60786a5be617001de3aae072cd2f879e59e85a5ac18) · [After (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/705.js#L22-L222) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/705.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "textureMergerPixelShader",
-       NW = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(55257),
+       PC = lC(55259),
+       AC = lC(55263),
+       KC = lC(55048),
+       LC = lC(55054),
+       vC = lC(65390),
+       bC = lC(55113),
+       cC = lC(65423),
+       hC = lC(55271),
+       kC = lC(55297);
+     const QC = "samplerFragmentAlternateDeclaration",
+       rC = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     oC.d.IncludesShadersStoreWGSL[QC] || (oC.d.IncludesShadersStoreWGSL[QC] = rC);
+     const yC = {
+       name: QC,
+ ... (185 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/706.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/706.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618)

#### 1. `bundles/preprod.bloxd.io/chunks/js/706.js` (Changed code · before: `L4-L11` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-54eae6d44fca5d5b9fe3a7bd108f47ef3ee113aa22de28d86938331d27d51618) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L210) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/706.js#L4-L11)

```diff
-   65029: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       proceduralVertexShaderWGSL: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "proceduralVertexShader",
-       NW = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+   65407: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "harmonicsFunctions",
+       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65466: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/707.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/707.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L4` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/707.js#L4-L31) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/707.js#L4)

```diff
-   65038: (WW, iW, OW) => {
+   65407: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "harmonicsFunctions",
+       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65582: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L6` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/707.js#L33) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/707.js#L6)

```diff
-       proceduralVertexShader: () => PW
+       openpbrVertexShaderWGSL: () => gC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L11` → after: `L35-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66aeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1dfc0dd1477f9d7b039372ffcaaa2a74ef22da04d43582f4824b6c8f6eda66ae) · [After (L35-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/707.js#L35-L88) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/707.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "proceduralVertexShader",
-       NW = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(55048),
+       PC = lC(55054),
+       AC = lC(65582),
+       KC = lC(55072),
+       LC = lC(55113),
+       vC = lC(55081),
+       bC = lC(65399),
+       cC = lC(55090),
+       hC = lC(55095),
+       kC = lC(55104),
+       QC = lC(55109),
+       rC = lC(55116),
+       yC = lC(65407);
+     const iC = "openpbrNormalMapVertexDeclaration",
+       XC = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/708.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/708.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/708.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/708.js#L4)

```diff
-   65051: (WW, iW, OW) => {
+   65542: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "openpbrDielectricReflectance",
+       PC = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65546: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L6` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/708.js#L98) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/708.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => PW
+       openpbrPixelShader: () => Kl
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/708.js` (Changed code · before: `L8-L11` → after: `L100-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bbde2dd6f6df022b6a33676bec91f8c0598c0ce717788370e73e167841679f87) · [After (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/708.js#L100-L285) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/708.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "greasedLinePixelShader",
-       NW = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     mW.c.ShadersStoreWGSL[EW] || (mW.c.ShadersStoreWGSL[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(54917),
+       PC = lC(54925),
+       AC = lC(54932),
+       KC = lC(65534),
+       LC = lC(54910);
+     const vC = "openpbrFragmentDeclaration",
+       bC = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
+     oC.d.IncludesShadersStore[vC] || (oC.d.IncludesShadersStore[vC] = bC);
+     const cC = {
+       name: vC,
+       shader: bC
+     };
+     var hC = lC(54750),
+       kC = lC(54753),
+       QC = lC(65524),
+ ... (170 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/709.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/709.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/709.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/709.js#L4)

```diff
-   65056: (WW, iW, OW) => {
+   65589: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "openpbrDielectricReflectance",
+       PC = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
+   },
+   65592: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L6` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/709.js#L85) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/709.js#L6)

```diff
-       greasedLinePixelShader: () => PW
+       openpbrPixelShaderWGSL: () => Pl
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/709.js` (Changed code · before: `L8-L11` → after: `L87-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00c25320fdf9e6c50f03eb96c1200f628a346b82c524b9a0c00216ac82ea2e8) · [After (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/709.js#L87-L266) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/709.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "greasedLinePixelShader",
-       NW = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
+     var oC = lC(42376),
+       aC = lC(55257),
+       PC = lC(55259),
+       AC = lC(55263),
+       KC = lC(55048),
+       LC = lC(55054),
+       vC = lC(65582),
+       bC = lC(55113),
+       cC = lC(65423),
+       hC = lC(55271),
+       kC = lC(55297),
+       QC = lC(65430);
+     const rC = "openpbrFragmentSamplersDeclaration",
+       yC = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
+     oC.d.IncludesShadersStoreWGSL[rC] || (oC.d.IncludesShadersStoreWGSL[rC] = yC);
+     const iC = {
+ ... (164 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/710.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/710.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/710.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/710.js#L4)

```diff
-   65059: (WW, iW, OW) => {
+   65631: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/710.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/710.js#L6-L7)

```diff
-       rebuildScenePbrPipelines: () => LW,
-       rebuildSceneRenderables: () => cW
+       textureMergerPixelShaderWGSL: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/710.js` (Changed code · before: `L9-L192` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8b1f4d5f511d398dacdc90a87c42fecb633e0b214d77d6594dfbd2200d3697a) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/710.js#L8-L14) · [Before (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/710.js#L9-L192)

```diff
-     var mW = OW(53885),
-       EW = (WW, iW) => WW.order - iW.order,
-       NW = 8,
-       PW = WW => cW(WW);
-     async function LW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await wW(WW, "pbr", iW)
-     }
-     async function cW(WW) {
-       await wW(WW, void 0, !1)
-     }
-     async function wW(WW, iW, LW) {
-       const cW = WW;
-       if (!cW._built && !LW) return;
-       const wW = cW._lightListVersion ?? 0,
-         tW = cW.surface.engine,
- ... (168 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "textureMergerPixelShader",
+       PC = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
+     oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/86.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/86.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L4)

```diff
-   35236: (WW, iW, OW) => {
+   10711: (CC, DC) => {
+     DC.c = 8, DC.i = function(CC, DC, lC, oC) {
+       if (!Array.isArray(CC)) return !!CC;
+       DC -= Math.floor(DC), lC -= Math.floor(lC), oC -= Math.floor(oC);
+       for (var aC = 0; aC < CC.length; aC += 6)
+         if (DC >= CC[aC] && DC < CC[aC + 3] && lC >= CC[aC + 1] && lC < CC[aC + 4] && oC >= CC[aC + 2] && oC < CC[aC + 5]) return !0;
+       return !1
+     }, DC.g = function(CC) {
+       for (var DC = [], lC = 0; lC < CC.length; lC++) {
+         var oC = CC[lC];
+         if (2 !== oC.length || 3 !== oC[0].length || 3 !== oC[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var aC = 0; aC < 3; aC++) {
+           var PC = oC[0][aC],
+             AC = oC[1][aC];
+           if (!Number.isInteger(PC) || !Number.isInteger(AC) || PC < 0 || AC > 8 || PC >= AC) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           DC[6 * lC + aC] = PC / 8, DC[6 * lC + aC + 3] = AC / 8
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L6` → after: `L27-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L27-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L27-L127) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L6)

```diff
-       c: () => mW
+       B: () => PC,
+       C: () => kC,
+       E: () => rC,
+       F: () => QC,
+       H: () => vC,
+       I: () => hC,
+       e: () => oC,
+       i: () => aC,
+       m: () => yC,
+       o: () => LC,
+       s: () => iC,
+       v: () => KC,
+       z: () => AC
+     });
+     const oC = 48 == lC.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       aC = .002,
+ ... (85 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L9-L35` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L131-L132) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L9-L35)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L37-L63` → after: `L134-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L134-L156) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L37-L63)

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
+       PC = "Belt Tunnel",
+       AC = 5,
+       KC = "|exit";
+ 
+     function LC(CC, DC) {
+       return DC ? `${PC}|meta|rot${CC}${KC}` : 1 === CC ? PC : `${PC}|meta|rot${CC}`
+     }
+ 
+     function vC(CC) {
+       return CC.endsWith(KC) && CC.startsWith(`${PC}|`)
+     }
+     const bC = [
+         [0, -1],
+         [-1, 0],
+         [0, 1],
+         [1, 0]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L65-L91` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L158-L161) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L65-L91)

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
+       QC = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L93-L119` → after: `L163-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L163-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L163-L240) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L93-L119)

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
+       rC = "|right";
+ 
+     function yC(CC) {
+       return CC.split("|")[0] !== cC ? null : CC.endsWith(kC.leftFront) ? "leftFront" : CC.endsWith(kC.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function iC(CC, DC, lC) {
+       return function(CC) {
+         const DC = yC(CC);
+         return null === DC ? [] : QC[DC]
+       }(CC).map((CC => "right" === CC ? [lC, -DC] : "left" === CC ? [-lC, DC] : [DC, lC]))
+     }
+ 
+     function XC(CC) {
+       return CC.split("|")[0] === hC && CC.endsWith(rC)
+     }
+ ... (62 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L121-L146` → after: `L242-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L242-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L242-L249) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L121-L146)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L148-L173` → after: `L251-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L251-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L251-L630) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L148-L173)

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
+       ZQ: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...cC.pe],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function nC(CC, DC) {
+       let {
+         textureAnimation: lC,
+         rotatable: oC = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L175-L205` → after: `L632-L12969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L632-L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L632-L12969) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L175-L205)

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
+       SC = {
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
+ ... (12322 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L207-L234` → after: `L12971-L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L12971-L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L12971-L13209) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L207-L234)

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
+       WC = CC => 0 === CC ? XC.c : tC[CC].name;
+ 
+     function mC(CC) {
+       return null !== tC[CC].meta.open
+     }
+     const fC = tC.Unloaded.id,
+       GC = {
+         "Patterned Yellow Glass": 1007,
+         "Black Concrete Slab|meta|rot4|side": 1220,
+         Grenade: 1221,
+         "Cherry Block": 1270,
+         "Bouncy Bomb Block": 1271,
+         "Obby Rocket": 1272,
+         "Kill Spikes": 1278,
+         "Corn Plant|FreshlyGrown": 1290,
+         "Loot Chest|meta|rot4": 1294,
+ ... (223 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L236-L262` → after: `L13211-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L13211-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L13211-L13543) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L236-L262)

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
+       [gC, zC] = Object.entries(tC).at(-1);
+     if (gC !== Object.keys(GC).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${gC}": ${zC.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
+     Object.entries(GC).forEach((CC => {
+       let [DC, lC] = CC;
+       if (tC[DC].id !== lC) throw new Error(`${DC} id is not ${lC}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
+     }));
+     for (const NC of QC.u) {
+       const CC = (0, cC.jc)(NC);
+       if (!tC[CC]) throw new Error(`Missing Mob Spawner Block for mob type ${NC}: please add '...getMobSpawnerBlock("${NC}"),' to the end of blockInitInfo.ts`)
+     }
+     for (const NC of rC.i) {
+       var YC;
+       if (null === (YC = rC.h[NC]) || void 0 === YC || !YC.supportsFriendship) continue;
+       const CC = (0, cC.ec)(NC);
+       if (!tC[CC]) throw new Error(`Missing Mob Painting Block for mob type ${NC}: please add '...getMobPaintingBlock("${NC}"),' to the end of blockInitInfo`)
+     }
+ ... (317 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L264-L292` → after: `L13545-L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L13545-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L13545-L15116) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L264-L292)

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
+       XC = [(0, oC.g)([
+         [
+           [0, 0, 7],
+           [8, 8, 8]
+         ]
+       ]), (0, oC.g)([
+         [
+           [7, 0, 0],
+           [8, 8, 8]
+         ]
+       ]), (0, oC.g)([
+         [
+           [0, 0, 0],
+           [8, 8, 1]
+         ]
+       ]), (0, oC.g)([
+ ... (1556 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L294-L322` → after: `L15118-L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15118-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15118-L15119) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L294-L322)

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
+       bC = {
+         underside: "electric_drill_bottom"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L324-L351` → after: `L15121-L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15121-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15121-L15122) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L324-L351)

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
+       cC = {
+         underside: "deep_drill_bottom"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L353-L379` → after: `L15124-L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15124-L15125) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L353-L379)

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
+       hC = {
+         backRuns: !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L381-L409` → after: `L15127-L15128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15127-L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15127-L15128) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L381-L409)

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
+       kC = {
+         backRuns: !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L411-L438` → after: `L15130-L15407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15130-L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15130-L15407) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L411-L438)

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
+       QC = {
+         underside: "sky_tap_bottom"
+       },
+       rC = {
+         uniform: !0
+       },
+       yC = {
+         burner_drill_side: {
+           animationInterval: 200
+         },
+         crusher_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         smelter_side: {
+           animationInterval: 650
+ ... (262 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L440-L465` → after: `L15409-L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15409-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15409-L15455) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L440-L465)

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
+       UC = "reactor_frame",
+       TC = 4,
+       dC = 4,
+       MC = 400;
+ 
+     function IC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
+         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
+       return {
+         animTextures: Array.from({
+           length: DC
+         }, ((DC, oC) => `${CC}${lC}${oC}`)),
+         animationInterval: oC
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L467-L494` → after: `L15457-L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15457-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15457-L15459) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L467-L494)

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
+       JC = {
+         ...FC,
+         altActionable: !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L496-L524` → after: `L15461-L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R15461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L15461-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L15461-L15563) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L496-L524)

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
+       OC = {
+         ttb: 5e11,
+         drops: null
+       };
+ 
+     function VC(CC, DC, lC, oC) {
+       return {
+         [CC]: DC,
+         [`${CC}|meta|rot1|${lC}`]: {
+           ...DC,
+           ...oC
+         }
+       }
+     }
+ 
+     function HC(CC, DC, lC) {
+ ... (87 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/86.js` (Changed code · before: `L527` → after: `L16026-L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14R16026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7bed313184d0e14d814233c0c7ab540aef253da778762b303cfee51c99fd5e14) · [After (L16026-L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/86.js#L16026-L16415) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/86.js#L527)

```diff
-     for (const EW of Object.values(mW)) EW.msPerRound = 60 / EW.fireRate * 1e3, EW.msPerRoundTouchScreen = void 0 !== EW.fireRateWithHeldTouch ? 60 / EW.fireRateWithHeldTouch * 1e3 : EW.msPerRound, EW.cadenceMs ??= EW.msPerRound, EW.altYVelocityInaccuracy ??= EW.yVelocityInaccura … [truncated]
+ 
+     function vC(CC, DC) {
+       const [lC, aC] = oC.c[CC];
+       return "left" === DC ? [-lC, -aC] : [lC, aC]
+     }
+   },
+   10758: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => QC,
+       g: () => aC,
+       i: () => hC,
+       k: () => kC,
+       m: () => rC,
+       o: () => vC,
+       p: () => LC,
+       t: () => cC,
+ ... (374 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/87.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/87.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/87.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/87.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/87.js#L4)

```diff
-   38204: (WW, iW, OW) => {
+   35852: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/87.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/87.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/87.js#L6-L11)

```diff
-       c: () => PW,
-       d: () => cW,
-       h: () => wW,
-       j: () => tW,
-       n: () => LW,
-       r: () => jW
+       d: () => oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/87.js` (Changed code · before: `L41-L53` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/87.js#L9-L524) · [Before (L41-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/87.js#L41-L53)

```diff
-       name: "diamondVariants",
-       materials: NW.o,
-       kinds: NW.m.map((WW => WW.trimStart())),
-       inheritsFrom: WW => ({
-         material: "Diamond",
-         kind: WW
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (WW, iW) => {
-         if ("Fragment" === iW) return {
-           translationKey: "Magmasteel" === WW ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/87.js` (Changed code · before: `L56-L9613` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5c65a3eb47529196d724d1d7bae3d2717afbc1040757598dc78ab1eba3b17b3) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/87.js#L527) · [Before (L56-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/87.js#L56-L9613)

```diff
- 
-     function xW(WW) {
-       return {
-         translationKey: `item:${(0,mW.qe)(WW)}`
-       }
-     }
-     const lW = {
-         name: "decorativeArmour",
-         materials: NW.g,
-         kinds: EW.d,
-         inheritsFrom: WW => ({
-           material: "Diamond",
-           kind: WW
-         }),
-         displayName: xW
-       },
- ... (9542 more removed lines; see GitHub link above)
+     for (const aC of Object.values(oC)) aC.msPerRound = 60 / aC.fireRate * 1e3, aC.msPerRoundTouchScreen = void 0 !== aC.fireRateWithHeldTouch ? 60 / aC.fireRateWithHeldTouch * 1e3 : aC.msPerRound, aC.cadenceMs ??= aC.msPerRound, aC.altYVelocityInaccuracy ??= aC.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/88.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/88.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46)

#### 1. `bundles/preprod.bloxd.io/chunks/js/88.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/88.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/88.js#L4)

```diff
-   38208: (WW, iW, OW) => {
+   39105: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/88.js` (Changed code · before: `L6-L7` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/88.js#L6-L11) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/88.js#L6-L7)

```diff
-       c: () => mW,
-       d: () => EW
+       e: () => AC,
+       i: () => LC,
+       l: () => vC,
+       o: () => bC,
+       r: () => KC,
+       u: () => yC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/88.js` (Changed code · before: `L9-L10` → after: `L13-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d4f3a0dc58aa09520c3c4a5417ecba875c87036971bd8cb366a3c3376cf3e46) · [After (L13-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/88.js#L13-L9613) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/88.js#L9-L10)

```diff
-     const mW = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       EW = 47 == OW.j ? ["canAutoStep", "speedMultiplier"] : null
+     var oC = lC(382),
+       aC = lC(684),
+       PC = lC(386);
+     const AC = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
+ 
+     function KC(CC, DC) {
+       return "" === DC ? CC : `${CC} ${DC}`
+     }
+ 
+     function LC(CC, DC, lC, aC) {
+       const PC = CC.replace((0, oC.Ae)(DC.material), (0, oC.Ae)(lC));
+       if (DC.kind === aC || "" === DC.kind) return PC;
+       const AC = (0, oC.Ae)(DC.kind);
+       if (!PC.includes(AC)) throw new Error(`Cannot name assets for "${KC(lC,aC)}": "${PC}" has no "${AC}" to replace`);
+       return PC.replace(AC, (0, oC.Ae)(aC))
+     }
+ ... (9585 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/89.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/89.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/89.js` (Changed code · before: `L4-L340` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-61bae065020c990a5bf2541e3c3a7690adcae82a50b8ec2dc913c7112d34c04b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/89.js#L4-L10) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/89.js#L4-L340)

```diff
-   38210: (WW, iW, OW) => {
-     if (OW.d(iW, {
-         b: () => cW,
-         e: () => EW,
-         i: () => PW,
-         j: () => NW,
-         m: () => KW,
-         n: () => UW
-       }), 47 == OW.j) var mW = OW(38214);
-     const EW = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       NW = ["Blade", "Guard", "Handle"],
-       PW = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   39108: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC,
+       e: () => aC
+     });
+     const oC = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       aC = 48 == lC.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/90.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/90.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L4-L39930` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L4-L131) · [Before (L4-L39930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L4-L39930)

```diff
-   38345: (WW, iW, OW) => {
-     var mW = {
-       "./67/67_Atlas.png": 28184,
-       "./67/67_Model.glb": 34226,
-       "./67/67_Reconstructed.glb": 34231,
-       "./67/variations/0_67_default.png": 28186,
-       "./Armour Collector/Armour Collector_Atlas.png": 28195,
-       "./Armour Collector/Armour Collector_Model.glb": 34240,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 34249,
-       "./Armour Collector/variations/0_armour collector_default.png": 28204,
-       "./Bear/BearSaddle_Atlas.png": 28212,
-       "./Bear/Bear_Atlas.png": 28215,
-       "./Bear/Bear_Model.glb": 34258,
-       "./Bear/variations/0_bear_default.png": 28221,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28229,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 34261,
- ... (39911 more removed lines; see GitHub link above)
+   39117: (CC, DC, lC) => {
+     if (lC.d(DC, {
+         b: () => LC,
+         e: () => aC,
+         f: () => AC,
+         j: () => PC,
+         n: () => xC,
+         q: () => iC
+       }), 48 == lC.j) var oC = lC(39121);
+     const aC = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       PC = ["Blade", "Guard", "Handle"],
+       AC = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L39934-L39937` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L137-L139) · [Before (L39934-L39937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L39934-L39937)

```diff
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
+         Blade: 1,
+         Guard: .6,
+         Handle: .4
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L39940-L39954` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L145-L148) · [Before (L39940-L39954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L39940-L39954)

```diff
-         FP: 2.5,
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
+           describe: CC => `${uC(.06*CC)} less damage taken`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L39956-L39979` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L150-L153) · [Before (L39956-L39979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L39956-L39979)

```diff
-         speedMultiplier: 12,
-         fluidSpeedMultiplier: .4 / 12,
-         movementForceMultiplier: .5,
-         maxPushDistance: 10,
-         standingFriction: 2,
-         disableFootstepSounds: !0,
-         horizontalBounciness: .6,
-         steering: cW
-       },
-       tW = {
-         ...cW,
-         gripStrength: 5,
-         turnRate: 2.2
-       },
-       ZW = {
-         FP: 3,
- ... (8 more removed lines; see GitHub link above)
+         coins: {
+           name: "Midas",
+           amount: 4,
+           describe: CC => `Mobs you slay drop ${Math.round(4*CC)}+ extra coins`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L39981-L40000` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L155-L159) · [Before (L39981-L40000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L39981-L40000)

```diff
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: tW,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .025,
-           maxIntensity: .5,
-           durationMs: 250
-         }
-       };
- 
-     function xW(WW, iW) {
-       return {
-         ...ZW,
-         speedMultiplier: iW,
- ... (4 more removed lines; see GitHub link above)
+         crit: {
+           name: "Keen Edge",
+           chance: .12,
+           amount: .6,
+           describe: CC => `${uC(.12*CC)} chance to strike for +60% damage`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40002-L40021` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L161-L164) · [Before (L40002-L40021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40002-L40021)

```diff
-         horizontalBounciness: 0,
-         steering: {
-           ...tW,
-           turnRate: 1.65
-         }
-       }
-     }
-     const lW = {
-       [mW.g.KART]: {},
-       [mW.g.OFF_ROADER]: ZW,
-       [mW.g.CAR]: {
-         FP: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
- ... (4 more removed lines; see GitHub link above)
+         bossBane: {
+           name: "Bossbane",
+           amount: .2,
+           describe: CC => `+${uC(.2*CC)} damage to bosses`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40023-L40027` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L166-L171) · [Before (L40023-L40027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40023-L40027)

```diff
-         horizontalBounciness: .45,
-         steering: {
-           ...cW,
-           gripStrength: 7.5,
-           turnRate: 2.6
+         firePool: {
+           name: "Magma Pool",
+           chance: .15,
+           amount: .12,
+           cooldownMs: 3e3,
+           describe: CC => `${uC(.15*CC)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40029-L40034` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L173-L176) · [Before (L40029-L40034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40029-L40034)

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
+           describe: CC => `Heal ${uC(.06*CC)} of the damage you deal`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40036` → after: `L178-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L178-L184) · [Before (L40036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40036)

```diff
-         speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block",  … [truncated]
+         starfall: {
+           name: "Starfall",
+           chance: .1,
+           amount: .6,
+           cooldownMs: 4e3,
+           describe: CC => `${uC(.1*CC)} chance to call a falling star that hits nearby mobs and slows them`
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40038-L40060` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L186-L190) · [Before (L40038-L40060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40038-L40060)

```diff
-       [mW.g.GOLD_MINING_DRILL]: xW("Gold Mining Drill", 5),
-       [mW.g.IRON_MINING_DRILL]: xW("Iron Mining Drill", 4),
-       [mW.g.DIAMOND_MINING_DRILL]: xW("Diamond Mining Drill", 6),
-       [mW.g.MOONSTONE_MINING_DRILL]: xW("Moonstone Mining Drill", 7),
-       [mW.g.ARMORED_CAR]: {
-         FP: 4.5,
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
+       QC = {
+         eclipseField: {
+           name: "Eclipse Field",
+           description: "Right-click: slow every mob within 6 blocks for 3s",
+           cooldownMs: 25e3
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40062-L40093` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L192-L195) · [Before (L40062-L40093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40062-L40093)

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
-     function AW(WW) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: WW,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
- ... (16 more removed lines; see GitHub link above)
+         starfall: {
+           name: "Meteor Shower",
+           description: "Right-click: call five falling stars around you",
+           cooldownMs: 3e4
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40095-L40098` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L197-L200) · [Before (L40095-L40098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40095-L40098)

```diff
-         airborneMode: {
-           activeMovementType: mW.m.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
+         magmaWave: {
+           name: "Magma Wave",
+           description: "Right-click: lay a line of fire pools ahead of you",
+           cooldownMs: 2e4
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40100-L40105` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L202-L205) · [Before (L40100-L40105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40100-L40105)

```diff
-         airborneMovement: AW(13)
-       },
-       jW = {
-         [mW.k.WOOD]: {},
-         [mW.k.IRON]: {
-           airborneMovement: AW(17)
+         bloodPact: {
+           name: "Blood Pact",
+           description: "Right-click: heal 30% of your health",
+           cooldownMs: 4e4
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40107-L40108` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L207-L210) · [Before (L40107-L40108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40107-L40108)

```diff
-         [mW.k.GOLD]: {
-           airborneMovement: AW(21)
+         moonDash: {
+           name: "Moon Dash",
+           description: "Right-click: dash forward, striking mobs you pass",
+           cooldownMs: 12e3
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40110-L40121` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L212-L215) · [Before (L40110-L40121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40110-L40121)

```diff
-         [mW.k.DIAMOND]: {
-           airborneMovement: AW(25)
-         }
-       },
-       UW = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...sW("Red"),
-         airborneMode: {
-           activeMovementType: mW.m.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
+         warcry: {
+           name: "Warcry",
+           description: "Right-click: deal 30% more damage for 8s",
+           cooldownMs: 35e3
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40123-L40124` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L217-L220) · [Before (L40123-L40124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40123-L40124)

```diff
-         airborneMovement: {
-           model: "heading"
+         quake: {
+           name: "Quake",
+           description: "Right-click: slam the ground, hurling mobs within 5 blocks",
+           cooldownMs: 18e3
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40126-L40129` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L222-L225) · [Before (L40126-L40129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40126-L40129)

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

#### 18. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40132-L40149` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L228-L229) · [Before (L40132-L40149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40132-L40149)

```diff
-       kW = {
-         [mW.d.YELLOW]: sW("Yellow"),
-         [mW.d.WHITE]: sW("White"),
-         [mW.d.RED]: sW("Red"),
-         [mW.d.PURPLE]: sW("Purple"),
-         [mW.d.PINK]: sW("Pink"),
-         [mW.d.ORANGE]: sW("Orange"),
-         [mW.d.MAGENTA]: sW("Magenta"),
-         [mW.d.LIME]: sW("Lime"),
-         [mW.d.LIGHT_GRAY]: sW("Light Gray"),
-         [mW.d.LIGHT_BLUE]: sW("Light Blue"),
-         [mW.d.GREEN]: sW("Green"),
-         [mW.d.GRAY]: sW("Gray"),
-         [mW.d.CYAN]: sW("Cyan"),
-         [mW.d.BROWN]: sW("Brown"),
-         [mW.d.BLUE]: sW("Blue"),
- ... (2 more removed lines; see GitHub link above)
+       rC = 48 == lC.j ? oC.d : null,
+       yC = "skyblock:forged:";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40151-L40254` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L231-L232) · [Before (L40151-L40254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40151-L40254)

```diff
-     function sW(WW) {
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${WW} Balloon`,
-           duration: 16e3
-         }
-       }
-     }
-     const MW = {
-       [mW.s.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [mW.s.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
- ... (88 more removed lines; see GitHub link above)
+     function iC(CC, DC) {
+       return `${CC} ${DC}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40258-L40261` → after: `L237-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L237-L242) · [Before (L40258-L40261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40258-L40261)

```diff
-       return (0, NW.qc)(WW) ? null : (0, NW._)(KW.p, (iW => {
-         var OW;
-         return null !== (OW = WW[(0, KW.f)(iW)]) && void 0 !== OW ? OW : 1
-       }), Float64Array)
+       let {
+         blade: DC,
+         guard: lC,
+         handle: oC
+       } = CC;
+       return `${yC}${DC.toLowerCase()}-${lC.toLowerCase()}-${oC.toLowerCase()}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40265-L40279` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L246-L253) · [Before (L40265-L40279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40265-L40279)

```diff
-       return (0, NW.qc)(WW) ? null : (0, NW._)(KW.p, (iW => {
-         const OW = WW[(0, KW.f)(iW)];
-         return void 0 === OW ? SW.Unset : OW ? SW.On : SW.Off
-       }), Uint8Array)
-     }
- 
-     function JW(WW, iW, OW) {
-       if (WW) {
-         let OW = !1;
-         for (let mW = 0; mW < iW.length; mW++) {
-           const EW = WW[iW[mW]];
-           if (EW === SW.On) return !0;
-           EW === SW.Off && (OW = !0)
-         }
-         if (OW) return !1
+       if (! function(CC) {
+           return "string" === typeof CC && CC.startsWith(yC)
+         }(CC)) return null;
+       const DC = CC.slice(yC.length).split("-").map((CC => aC.find((DC => DC.toLowerCase() === CC))));
+       return 3 !== DC.length || DC.includes(void 0) ? null : {
+         blade: DC[0],
+         guard: DC[1],
+         handle: DC[2]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40283-L40340` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L256) · [Before (L40283-L40340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40283-L40340)

```diff
-     const hW = {
-       [mW.p.DEFAULT]: new YW(EW.e, {}),
-       [mW.p.BOAT]: new YW(PW, LW),
-       [mW.p.GLIDER]: new YW(bW, jW),
-       [mW.p.BALLOON]: new YW(UW, kW),
-       [mW.p.SLEEPING]: new YW({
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
+     const EC = new Map;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40343-L40928` → after: `L259-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L259-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L259-L278) · [Before (L40343-L40928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40343-L40928)

```diff
-       return hW[WW]
-     }
- 
-     function nW(WW, iW) {
-       return hW[WW].getAllSettingsForTier(iW)
-     }
- 
-     function* uW() {
-       for (const WW in hW) {
-         const iW = Number(WW);
-         yield iW
-       }
-     }
- 
-     function oW(WW, iW, OW) {
-       const mW = iW ? WW.fluidSpeedMultiplier : OW ? WW.landSpeedMultiplier : WW.airSpeedMultiplier;
- ... (570 more removed lines; see GitHub link above)
+       var DC;
+       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC;
+       const oC = "string" === typeof CC ? RC(CC) : CC;
+       if (null === oC) return null;
+       const aC = XC(oC),
+         LC = lC === rC ? EC.get(aC) : void 0;
+       if (void 0 !== LC) return LC;
+       const yC = function(CC, DC) {
+         var lC, oC, aC, LC, rC, yC, iC, RC, EC;
+         const {
+           blade: xC,
+           guard: SC,
+           handle: BC
+         } = CC, sC = AC, ZC = xC === SC && SC === BC, UC = wC((1 + sC[xC].bladeDamage) * (ZC ? 1 + hC : 1)), TC = null !== (lC = DC.damageMultiplier) && void 0 !== lC ? lC : UC, dC = null !== (oC = DC.cooldownMultiplier) && void 0 !== oC ? oC : sC[BC].handleCooldown, MC = null != … [truncated]
+           const DC = {},
+             lC = {};
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40930-L40943` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L280-L282) · [Before (L40930-L40943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40930-L40943)

```diff
-           return PW > -kW[1] && mW.push((EW | PW << NW) & kW[3]), MW(mW)
-         }(tW[WW[kW[0]]]) : wW[WW[kW[0]]]
-       }
-       WW[kW[4]] = kW[9], sW(kW[42]) in KW && function(...WW) {
-         JW(WW[kW[4]] = kW[0], WW[kW[8]] = function(...WW) {
-           for (JW(WW[kW[4]] = kW[1], WW[kW[1]] = WW[kW[0]].length, WW[kW[106]] = [], WW[kW[51]] = kW[0], WW[kW[9]] = kW[0], WW[kW[0]].sort(((WW, iW) => WW - iW))), WW[kW[81]] = kW[0]; WW[kW[81]] < WW[kW[1]]; WW[kW[81]]++)
-             if (!(WW[kW[81]] > kW[0] && WW[kW[0]][WW[kW[81]]] === WW[kW[0]][WW[kW[81]] - kW[1]]))
-               for (JW(WW[kW[51]] = WW[kW[81]] + kW[1], WW[kW[9]] = WW[kW[1]] - kW[1]); WW[kW[51]] < WW[kW[9]];)
-                 if (WW[kW[0]][WW[kW[81]]] + WW[kW[0]][WW[kW[51]]] + WW[kW[0]][WW[kW[9]]] < kW[0]) WW[kW[51]]++;
-                 else if (WW[kW[0]][WW[kW[81]]] + WW[kW[0]][WW[kW[51]]] + WW[kW[0]][WW[kW[9]]] > kW[0]) WW[kW[9]]--;
-           else {
-             for (WW[kW[106]].push([WW[kW[0]][WW[kW[81]]], WW[kW[0]][WW[kW[51]]], WW[kW[0]][WW[kW[9]]]]); WW[kW[51]] < WW[kW[9]] && WW[kW[0]][WW[kW[51]]] === WW[kW[0]][WW[kW[51]] + kW[1]];) WW[kW[51]]++;
-             for (; WW[kW[51]] < WW[kW[9]] && WW[kW[0]][WW[kW[9]]] === WW[kW[0]][WW[kW[9]] - kW[1]];) WW[kW[9]]--;
-             JW(WW[kW[51]]++, WW[kW[9]]--)
+           for (const PC of Object.keys(DC)) {
+             const CC = 3 === lC[PC] ? cC : 2 === lC[PC] ? bC : 1;
+             DC[PC] = wC(DC[PC] * CC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40945-L40975` → after: `L284-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L284-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L284-L320) · [Before (L40945-L40975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40945-L40975)

```diff
-           return WW[kW[106]]
-         }, console.log(WW[kW[8]]))
-       }(), JW(EW()[iW(kW[106])](SW, WW[kW[0]][kW[107]][kW[0]], kW[0], WW[kW[0]][kW[107]][kW[14]]), EW()[iW(kW[106])](YW, kW[0], kW[0], kW[1]), EW().wj(YW, YW, EW()[iW(158)], WW[kW[1]]));
-       const OW = EW()[iW(159)](SW, YW);
-       EW().GA(yW, SW, YW, -OW);
-       const mW = WW[kW[51]] / kW[102],
-         NW = kW[1] - Math[iW(kW[78])](-WW[kW[14]] * mW);
-       JW(EW()[iW(161)](yW, yW, -NW * WW[kW[0]].FP / mW), WW[kW[0]][iW(162) + iW(kW[85])](yW))
-     }
-   },
-   39570: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => cW,
-       i: () => tW
-     });
-     const mW = .001,
- ... (15 more removed lines; see GitHub link above)
+           return DC
+         }(CC), tC = null !== (iC = DC.ability) && void 0 !== iC ? iC : null, FC = void 0 !== DC.name, JC = null !== (RC = DC.name) && void 0 !== RC ? RC : ZC ? `Pure ${xC} Sword` : `${sC[SC].epithet} ${xC} Sword`, OC = null !== (EC = DC.lore) && void 0 !== EC ? EC : `Forged by th … [truncated]
+           let {
+             blade: DC,
+             guard: lC,
+             handle: oC
+           } = CC;
+           const aC = AC;
+           return KC * (aC[DC].value + aC[lC].value + aC[oC].value)
+         }(CC), HC = sC[xC].value + sC[SC].value + sC[BC].value, WC = FC ? "Tier 5" : HC <= 4 ? "Tier 1" : HC <= 8 ? "Tier 2" : HC <= 14 ? "Tier 3" : HC <= 22 ? "Tier 4" : "Tier 5", mC = [];
+         1 !== TC && mC.push(`${jC(TC-1)} damage`);
+         1 !== dC && mC.push(`${uC(1/dC-1)} faster strikes`);
+         1 !== MC && mC.push(`${jC(MC-1)} knockback`);
+         IC > 0 && mC.push(`+${IC} reach`);
+         eC > 0 && mC.push(`${uC(eC)} less damage taken while held`);
+         const fC = [];
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40977` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L322-L323) · [Before (L40977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40977)

```diff
-       return wW
+       }(oC, null !== (DC = lC[aC]) && void 0 !== DC ? DC : {});
+       return lC === rC && EC.set(aC, yC), yC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40980-L40988` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L326-L327) · [Before (L40980-L40988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40980-L40988)

```diff
-     function LW(WW, iW, OW) {
-       const mW = Math.floor(iW.base[0] + EW),
-         NW = Math.floor(iW.max[0] - EW),
-         PW = Math.floor(iW.base[2] + EW),
-         LW = Math.floor(iW.max[2] - EW);
-       for (let EW = mW; EW <= NW; EW++)
-         for (let iW = PW; iW <= LW; iW++)
-           if (WW(EW, OW, iW)) return !0;
-       return !1
+     function nC(CC, DC) {
+       return "Blade" === DC ? CC.blade : "Guard" === DC ? CC.guard : CC.handle
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L40992-L41150` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L331) · [Before (L40992-L41150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L40992-L41150)

```diff
-       return WW.JC && WW.FP > 0 && WW.depenetrate && null === WW.nC
-     }
-     const wW = {
-       base: [0, 0, 0],
-       max: [0, 0, 0]
-     };
- 
-     function tW(WW, iW, OW) {
-       const NW = OW.base[1],
-         cW = Math.floor(NW),
-         tW = PW(WW, OW, cW),
-         ZW = tW - NW;
-       if (!(ZW >= mW)) return 0;
-       if (LW(iW, OW, cW)) return 0;
-       const xW = wW;
-       for (let mW = 0; mW < 3; mW++) xW.base[mW] = OW.base[mW], xW.max[mW] = OW.max[mW];
- ... (143 more removed lines; see GitHub link above)
+       return Math.round(100 * CC) / 100
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L41153-L41154` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L334-L335) · [Before (L41153-L41154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L41153-L41154)

```diff
-     function LW(WW, iW) {
-       return cW(WW) + 4 * cW(iW)
+     function uC(CC) {
+       return `${Math.round(100*CC)}%`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/90.js` (Changed code · before: `L41158` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16eR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5e3b85d664592d935b7ce1496fbfa1a0b2f1b56f343f7dabfa39155ff7c6d16e) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/90.js#L339) · [Before (L41158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/90.js#L41158)

```diff
-       return (Math.round(WW / (Math.PI / 2)) % 4 + 4) % 4
+       return `${CC>=0?"+":""}${uC(CC)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/91.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/91.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L4` → after: `L4-L39564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L4-L39564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L4-L39564) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L4)

```diff
-   5427: (WW, iW, OW) => {
+   39238: (CC, DC, lC) => {
+     var oC = {
+       "./67/67_Atlas.png": 28665,
+       "./67/67_Model.glb": 34816,
+       "./67/67_Reconstructed.glb": 34823,
+       "./67/variations/0_67_default.png": 28669,
+       "./Armour Collector/Armour Collector_Atlas.png": 28672,
+       "./Armour Collector/Armour Collector_Model.glb": 34830,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 34838,
+       "./Armour Collector/variations/0_armour collector_default.png": 28679,
+       "./Bear/BearSaddle_Atlas.png": 28687,
+       "./Bear/Bear_Atlas.png": 28692,
+       "./Bear/Bear_Model.glb": 34840,
+       "./Bear/variations/0_bear_default.png": 28699,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28704,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 34845,
+ ... (39545 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L8` → after: `L39717-L40046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR39717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L39717-L40046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L39717-L40046) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L8)

```diff
-       i: () => Qi,
+       f: () => LC
+     });
+     var oC = lC(393),
+       aC = lC.n(oC),
+       PC = lC(40521),
+       AC = lC.n(PC);
+ 
+     function KC(CC) {
+       return {
+         name: "collideEntitiesProjectile",
+         order: 70,
+         state: {
+           callback: null,
+           _lastPos: null
+         },
+         bZ: function(CC, DC) {},
+ ... (314 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L12` → after: `L40050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40050) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L12)

```diff
-       r: () => Vi,
+       p: () => AC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L15-L45` → after: `L40054-L40089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40054-L40089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40054-L40089) · [Before (L15-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L15-L45)

```diff
-       y: () => xO,
-       C: () => ZO,
-       F: () => Ii,
-       G: () => Di
-     });
-     var mW = OW(2381);
-     const EW = Function.prototype.toString,
-       NW = RegExp.prototype.exec,
-       PW = Reflect.apply,
-       LW = Function.prototype.call,
-       cW = Function.prototype.apply,
-       wW = Function.prototype.bind,
-       tW = Object.defineProperty,
-       ZW = Uint8Array;
-     let xW, lW;
-     try {
- ... (15 more removed lines; see GitHub link above)
+       x: () => RC,
+       y: () => iC
+     });
+     const aC = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function PC(CC) {
+       if (function(CC) {
+           for (let DC = 0; DC < aC.length; DC++)
+             if (CC === aC[DC]) return !0;
+           return !1
+         }(CC)) return !1;
+       const DC = oC(CC);
+       return "op" === DC || "ep" === DC || "wi" === DC || "pp" === DC || "fp:call" === CC || "fp:t" === CC
+     }
+ 
+     function AC(CC) {
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L47-L56` → after: `L40091-L40096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40091-L40096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40091-L40096) · [Before (L47-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L47-L56)

```diff
-     } catch {}
-     const jW = 16,
-       UW = 256,
-       kW = 0,
-       sW = 1,
-       MW = 2,
-       KW = 3;
-     let SW, YW = kW,
-       yW = PW,
-       TW = 0;
+       return DC + 1
+     }
+ 
+     function cC(CC) {
+       return "unknown" === CC || bC(CC) >= 0
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L59` → after: `L40099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40099) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L59)

```diff
-       return WW === `function ${iW}() { [native code] }` || WW === `function ${iW}() {\n    [native code]\n}`
+       return CC[DC] >= "\ud800" && CC[DC] <= "\udbff" && DC + 1 < CC.length && CC[DC + 1] >= "\udc00" && CC[DC + 1] <= "\udfff" ? 2 : 1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L67-L97` → after: `L40103-L40237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40103-L40237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40103-L40237) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L67-L97)

```diff
-       if (uW === nW && YW === sW && ! function() {
-           const WW = SW;
-           return TW >= UW && (yW(lW, xW, [WW]), TW = 0), WW[TW++] < 256 / jW
-         }()) return function(WW, iW, OW) {
-         return yW(WW, iW, OW ?? 0)
-       }(...arguments);
-       if (uW === hW || YW === MW) return PW(WW, iW, OW);
-       let mW;
-       uW = hW;
-       try {
-         YW === kW && (YW = KW, YW = function() {
-           const WW = PW(EW, PW, []);
-           if (JW(WW, "apply")) return MW;
-           if (null === PW(NW, /\(\.\.\.arguments\)/, [WW]) && null === PW(NW, /^function\s*\(\.\.\.[\w$]+\)/, [WW])) return MW;
-           if ("function" !== typeof bW || "function" !== typeof LW || "function" !== typeof cW || "function" !== typeof wW || "function" !== typeof tW || "function" !== typeof lW || "function" !== typeof ZW || !JW(PW(EW, LW, []), "call") || !JW(PW(EW, cW, []), "apply") || !JW(PW( … [truncated]
-           const iW = bW,
- ... (15 more removed lines; see GitHub link above)
+       return 2 === lC ? 4 : CC[DC] <= "\x7f" ? 1 : CC[DC] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function QC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       for (; oC < DC;) {
+         const DC = hC(CC, oC),
+           aC = kC(CC, oC, DC);
+         if (aC > lC) break;
+         lC -= aC, oC += DC
+       }
+       return oC
+     }
+ 
+     function rC(CC, DC) {
+       let lC = DC + 8;
+ ... (119 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L101` → after: `L40240-L40265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40240-L40265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40240-L40265) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L101)

```diff
-     let dW = PW;
+   },
+   38894: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       var lC, oC, aC, PC, AC, KC, LC, vC;
+       return CC.name === DC.name && ((null === (lC = CC.attributes) || void 0 === lC || null === (oC = lC.customAttributes) || void 0 === oC ? void 0 : oC.stackKey) === (null === (aC = DC.attributes) || void 0 === aC || null === (PC = aC.customAttributes) || void 0 === PC ? void  … [truncated]
+     }
+     lC.d(DC, {
+       c: () => oC
+     })
+   },
+   40094: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC,
+       f: () => LC,
+       i: () => AC,
+       l: () => vC,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L103-L104` → after: `L40267-L40268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40267-L40268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40267-L40268) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L103-L104)

```diff
-     function eW() {
-       return (dW === PW ? 0 : 3) + uW
+     function PC(CC) {
+       CC.gravityMultiplier = 2, CC.friction = 4, CC.MA = .02, CC.Hh = 0, CC.fluidDrag = .2
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L107-L109` → after: `L40271-L40272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40271-L40272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40271-L40272) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L107-L109)

```diff
-     function vW() {
-       const WW = eW();
-       return dW = PW, WW
+     function AC(CC, DC) {
+       return [CC[0] + .2 * DC() + .4, CC[1] + .5, CC[2] + .2 * DC() + .4]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L113` → after: `L40277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40277) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L113)

```diff
-       dW = WW >= 3 ? oW : PW, uW = WW % 3
+       return [KC - CC() * KC * 2, .05, KC - CC() * KC * 2]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L132-L138` → after: `L40281-L40286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40281-L40286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40281-L40286) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L132-L138)

```diff
-       if ("function" !== typeof WW) return "#a0.0";
-       const iW = dW(qW, FW, [WW]);
-       if (void 0 !== iW) return iW;
-       const OW = dW(DW, WW, []),
-         mW = OW.length > rW ? rW : OW.length,
-         EW = `#${function(WW,iW){const OW=dW(fW,GW,[iW]);if(null===OW)return"s";const mW=OW[1];if("ProxyObject"===mW)return"p";if(""!==mW)return dW(XW,mW,["bound "])?"b":"n";try{const iW=VW(WW,"name"),OW=void 0!==iW&&dW(pW,iW,["value"])?iW.value:void 0;return"string"===typeof OW& … [truncated]
-       return dW(RW, FW, [WW, EW]), EW
+       const DC = Math.hypot(CC[0], CC[1], CC[2]);
+       return DC > 0 && Number.isFinite(DC) ? [CC[0] / DC, CC[1] / DC, CC[2] / DC] : null
+     }
+ 
+     function bC(CC, DC) {
+       return [CC[0] + .5 * DC[0], CC[1] + .5 * DC[1], CC[2] + .5 * DC[2]]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L142-L143` → after: `L40290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40290) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L142-L143)

```diff
-       const iW = dW(fW, zW, [WW]);
-       return null === iW ? WW : iW[1]
+       return [3.5 / 30 * CC[0], 7 / 30 * CC[1], 3.5 / 30 * CC[2]]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L145-L155` → after: `L40292-L40317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40292-L40317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40292-L40317) · [Before (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L145-L155)

```diff
-     var ii = OW(2401);
-     const Oi = Function.prototype.toString,
-       mi = Object.getOwnPropertyDescriptor,
-       Ei = RegExp.prototype.exec,
-       Ni = Object.prototype.hasOwnProperty,
-       Pi = Set.prototype.has,
-       Li = WeakMap.prototype.get,
-       ci = WeakMap.prototype.set,
-       wi = Reflect.get,
-       ti = Object.getPrototypeOf,
-       Zi = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
+   },
+   40251: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC,
+       f: () => PC
+     });
+     const oC = ["Chest", "Loot Chest", "Moonstone Chest"],
+       aC = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L157-L164` → after: `L40319-L40325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40319-L40325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40319-L40325) · [Before (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L157-L164)

```diff
-     function xi(WW, iW, OW) {
-       return {
-         code: WW,
-         holder: iW,
-         key: OW,
-         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
-         native: new RegExp(`^function (get )?${OW}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
-       }
+     function PC(CC) {
+       return aC.find((DC => DC.exactMatch ? CC === DC.name : CC.includes(DC.name)))
+     }
+   },
+   38996: (CC, DC, lC) => {
+     function oC(CC) {
+       return CC.includes("Leaf Bed")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L167-L168` → after: `L40328-L40329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40328-L40329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40328-L40329) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L167-L168)

```diff
-     function li() {
-       return Zi
+     function aC(CC) {
+       return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L173-L174` → after: `L40332-L40333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40332-L40333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40332-L40333) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L173-L174)

```diff
-     function ji() {
-       return bi
+     function PC(CC) {
+       return CC.includes(" Strongbed")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L176-L181` → after: `L40335-L40377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40335-L40377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40335-L40377) · [Before (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L176-L181)

```diff
-     let Ui, ki;
-     try {
-       const WW = globalThis.crypto,
-         iW = WW?.subtle;
-       Ui = WW ? ti(WW) : void 0, ki = iW ? ti(iW) : void 0
-     } catch {}
+ 
+     function AC(CC) {
+       return oC(CC) || aC(CC) || PC(CC)
+     }
+     lC.d(DC, {
+       c: () => AC,
+       f: () => oC,
+       g: () => PC,
+       k: () => aC
+     })
+   },
+   38991: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => vC
+     });
+     var oC = lC(38996),
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L184-L186` → after: `L40380-L40395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40380-L40395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40380-L40395) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L184-L186)

```diff
-       for (let OW = WW; void 0 !== OW && null !== OW; OW = ti(OW)) {
-         const WW = mi(OW, iW);
-         if (WW) return WW
+       var lC;
+       const bC = (0, oC.d)(DC),
+         cC = bC.physicsBodyDimensions.width,
+         hC = bC.physicsBodyDimensions.height,
+         kC = bC.hitBoxDimensions.width,
+         QC = bC.hitBoxDimensions.height,
+         rC = Math.min(Math.max(cC * CC, AC), aC.f),
+         yC = Math.min(Math.max(hC * CC, KC), aC.c),
+         iC = Math.max(kC * Math.min(CC, aC.f / cC), LC),
+         XC = Math.max(QC * Math.min(CC, aC.c / hC), vC);
+       return {
+         physicsBodyWidth: rC,
+         physicsBodyHeight: yC,
+         collideEntitiesWidthExpand: Math.max(0, iC - rC),
+         collideEntitiesHeightExpand: Math.max(0, XC - yC),
+         shadowSize: PC * CC * (null !== (lC = bC.modelScale) && void 0 !== lC ? lC : 1)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L189-L242` → after: `L40398-L40411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40398-L40411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40398-L40411) · [Before (L189-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L189-L242)

```diff
-     const Mi = [xi("in", li, "instantiate", {
-       tier: "weighted",
-       onNamespace: !0
-     }), xi("is", li, "instantiateStreaming", {
-       tier: "weighted",
-       onNamespace: !0
-     }), xi("co", li, "compile", {
-       tier: "weighted",
-       onNamespace: !0
-     }), xi("cs", li, "compileStreaming", {
-       tier: "weighted",
-       onNamespace: !0
-     }), xi("mo", li, "Module", {
-       isConstructor: !0,
-       tier: "punished",
-       onNamespace: !0
- ... (38 more removed lines; see GitHub link above)
+   },
+   39800: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC,
+       f: () => vC,
+       g: () => KC
+     });
+     var oC = lC(39807),
+       aC = lC(4121),
+       PC = lC.n(aC);
+ 
+     function AC(CC, DC, lC) {
+       return `${CC}|${DC}|${lC}`
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L245-L250` → after: `L40414-L40415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40414-L40415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40414-L40415) · [Before (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L245-L250)

```diff
-       let iW;
-       try {
-         const OW = wi(globalThis, WW);
-         iW = "function" === typeof OW ? OW.prototype : void 0
-       } catch {}
-       return () => iW
+       const [DC, lC, oC] = CC.split("|");
+       return [Number(DC), Number(lC), Number(oC)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L253-L254` → after: `L40419-L40420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40419-L40420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40419-L40420) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L253-L254)

```diff
-     function Si(WW, iW, OW) {
-       return OW.map((OW => xi(WW, iW, OW)))
+     function vC(CC) {
+       return PC()(CC, [LC, LC, LC])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L256-L257` → after: `L40422-L40523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40422-L40523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40422-L40523) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L256-L257)

```diff
-     const Yi = xi("rx", Ki("HTMLCanvasElement"), "getContext"),
-       yi = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+     const bC = PC()(new Uint16Array(LC * LC * LC), [LC, LC, LC]);
+     oC.encode(bC.data)
+   },
+   39723: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => jC,
+       f: () => uC,
+       i: () => ZC,
+       h: () => sC,
+       l: () => UC,
+       o: () => SC,
+       s: () => dC,
+       w: () => TC
+     });
+     var oC = lC(7668),
+       aC = lC(39732),
+ ... (86 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L259-L261` → after: `L40525-L40549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40525-L40549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40525-L40549) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L259-L261)

```diff
-         webgpu: [...Si("gd", Ki("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Si("gq", Ki("GPUQueue"), ["submit", "writeBuffer"]), ...Si("ge", Ki("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Si("gp", Ki("GPURenderPassEncoder … [truncated]
-         webgl: [...Si("g2", Ki("WebGL2RenderingContext"), [...yi, "drawArraysInstanced", "drawElementsInstanced"]), Yi],
-         webgl1: [...Si("g1", Ki("WebGLRenderingContext"), yi), Yi]
+         ...LC,
+         gripStrength: 5,
+         turnRate: 2.2
+       },
+       cC = {
+         MA: 3,
+         gravityMultiplier: 4,
+         jumpMultiplier: 3,
+         speedMultiplier: 10,
+         fluidSpeedMultiplier: .04,
+         riderOffset: [0, .25, -.2],
+         effect: {
+           name: "Driving",
+           icon: "Off Roader"
+         },
+         horizontalBounciness: .3,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L267-L271` → after: `L40553-L40565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40553-L40565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40553-L40565) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L267-L271)

```diff
-       const OW = vW();
-       try {
-         dW(ci, Hi, [WW, iW])
-       } finally {
-         gW(OW)
+       return {
+         ...cC,
+         speedMultiplier: DC,
+         fluidSpeedMultiplier: .02,
+         effect: {
+           name: "Driving",
+           icon: CC
+         },
+         horizontalBounciness: 0,
+         steering: {
+           ...bC,
+           turnRate: 1.65
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L276-L281` → after: `L40632-L40640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40632-L40640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40632-L40640) · [Before (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L276-L281)

```diff
-       try {
-         const iW = wO(WW),
-           OW = dW(Li, Hi, [iW]);
-         return OO(OW, WW) ? oi(WW, !0) : `${oi(WW,!1)}${QW(OW??iW)}`
-       } catch {
-         return `${oi(WW,!1)}${QW(void 0)}`
+       return {
+         model: "cameraDirection",
+         maxSpeed: CC,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+         friction: 0,
+         impulseDecayTicks: 100,
+         biasMagnitude: 1.5,
+         excessVelocityBleedPerTick: .5
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L285-L290` → after: `L40710-L40813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40710-L40813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40710-L40813) · [Before (L285-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L285-L290)

```diff
-     function oi(WW, iW) {
-       let {
-         code: OW,
-         key: mW
-       } = WW;
-       return `wh:${OW}${iW?"-dbg":""}:${mW}`
+     function RC(CC) {
+       return {
+         effect: {
+           name: "Floating",
+           icon: `${CC} Balloon`,
+           duration: 16e3
+         }
+       }
+     }
+     const EC = {
+       [oC.l.ROTATION_1]: {
+         fixedHeading: 0
+       },
+       [oC.l.ROTATION_2]: {
+         fixedHeading: Math.PI / 2
+       },
+ ... (88 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L294` → after: `L40817-L40820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40817-L40820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40817-L40820) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L294)

```diff
-       return Object.values(Ti).flatMap((iW => iW.map((iW => oi(iW, WW)))))
+       return (0, PC.Ic)(CC) ? null : (0, PC.Z)(xC.n, (DC => {
+         var lC;
+         return null !== (lC = CC[(0, xC.h)(DC)]) && void 0 !== lC ? lC : 1
+       }), Float64Array)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L301` → after: `L40824-L40827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40824-L40827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40824-L40827) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L301)

```diff
-       Ji = Ti[WW]
+       return (0, PC.Ic)(CC) ? null : (0, PC.Z)(xC.n, (DC => {
+         const lC = CC[(0, xC.h)(DC)];
+         return void 0 === lC ? nC.Unset : lC ? nC.On : nC.Off
+       }), Uint8Array)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L304-L309` → after: `L40830-L40838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40830-L40838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40830-L40838) · [Before (L304-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L304-L309)

```diff
-     function Vi(WW) {
-       const iW = vW();
-       try {
-         return fi(WW) || fi(Wi(WW))
-       } finally {
-         gW(iW)
+     function SC(CC, DC, lC) {
+       if (CC) {
+         let lC = !1;
+         for (let oC = 0; oC < DC.length; oC++) {
+           const aC = CC[DC[oC]];
+           if (aC === nC.On) return !0;
+           aC === nC.Off && (lC = !0)
+         }
+         if (lC) return !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L314` → after: `L40902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40902) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L314)

```diff
-       return dW(Pi, vi, [WW])
+       return BC[CC]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L317-L318` → after: `L40905-L40906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40905-L40906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40905-L40906) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L317-L318)

```diff
-     function Ci(WW) {
-       return new Set(Mi.filter((iW => iW.tier === WW)).map((WW => `wh:${WW.code}`)))
+     function ZC(CC, DC) {
+       return BC[CC].getAllSettingsForTier(DC)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L325-L330` → after: `L40909-L40912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40909-L40912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40909-L40912) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L325-L330)

```diff
-     function Gi(WW) {
-       const iW = vW();
-       try {
-         return ai(Wi(WW))
-       } finally {
-         gW(iW)
+     function* UC() {
+       for (const CC in BC) {
+         const DC = Number(CC);
+         yield DC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L334-L340` → after: `L40916-L40918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40916-L40918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40916-L40918) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L334-L340)

```diff
-     function Ii(WW) {
-       const iW = vW();
-       try {
-         return Wi(WW)
-       } finally {
-         gW(iW)
-       }
+     function TC(CC, DC, lC) {
+       const oC = DC ? CC.fluidSpeedMultiplier : lC ? CC.landSpeedMultiplier : CC.airSpeedMultiplier;
+       return CC.speedMultiplier * oC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L343-L344` → after: `L40921-L41013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR40921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L40921-L41013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L40921-L41013) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L343-L344)

```diff
-     function ai(WW) {
-       return dW(Pi, Ri, [WW])
+     function dC(CC, DC, lC) {
+       return null !== CC.fixedHeading ? CC.fixedHeading : CC.steering ? DC : lC
+     }
+   },
+   39756: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+     });
+     var oC = lC(10709),
+       aC = lC(382);
+     const PC = {
+         Vines: {
+           upForceScalar: 1.05
+         },
+         "Maple Ladder": {
+           upForceScalar: 1.05
+ ... (77 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L347-L352` → after: `L41027-L41033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41027-L41033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41027-L41033) · [Before (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L347-L352)

```diff
-     function ri(WW) {
-       const iW = vW();
-       try {
-         return zi(WW)
-       } finally {
-         gW(iW)
+     function PC(CC, DC, lC, oC, PC, AC, KC) {
+       if (!DC || !lC || !oC) return aC;
+       if (CC.released) return CC;
+       const LC = PC ? CC.gJ + AC : 0;
+       return {
+         gJ: LC,
+         released: LC >= KC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L356-L357` → after: `L41037-L41038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41037-L41038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41037-L41038) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L356-L357)

```diff
-     function zi(WW) {
-       return dW(Pi, qi, [WW])
+     function AC(CC, DC, lC) {
+       return !CC.released && (lC || !DC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L360-L361` → after: `L41041-L41042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41041-L41042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41041-L41042) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L360-L361)

```diff
-     function Fi(WW) {
-       return "wb" === WW || dW(Pi, Xi, [WW])
+     function KC(CC, DC, lC, oC, aC) {
+       return CC && DC && (0 !== lC[0] && !oC || 0 !== lC[2] && !aC)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L364-L370` → after: `L41053-L41054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41053-L41054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41053-L41054) · [Before (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L364-L370)

```diff
-     function Qi(WW) {
-       const iW = vW();
-       try {
-         return Fi(WW) || zi(WW)
-       } finally {
-         gW(iW)
-       }
+     function aC(CC, DC) {
+       return CC && DC === oC.k.DEFAULT
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L372-L378` → after: `L41056-L41067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41056-L41067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41056-L41067) · [Before (L372-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L372-L378)

```diff
- 
-     function WO(WW) {
-       const iW = vW();
-       try {
-         return "wb" === WW || Bi && Fi(WW)
-       } finally {
-         gW(iW)
+     const PC = 150,
+       AC = 1.6,
+       KC = 65,
+       LC = 500,
+       vC = .6,
+       bC = .5;
+     class cC {
+       constructor() {
+         this.eo = 0, this.qo = 0, this.yVelocity = 0
+       }
+       reset() {
+         this.eo = 0, this.qo = 0, this.yVelocity = 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L382-L387` → after: `L41071-L41076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41071-L41076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41071-L41076) · [Before (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L382-L387)

```diff
-     function iO(WW, iW) {
-       let {
-         isGetter: OW
-       } = iW;
-       const mW = mi(WW, OW ? "get" : "value");
-       return void 0 === mW ? void 0 : mW.value
+     function hC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       CC.eo = DC ? Math.min(CC.eo + AC / PC * aC, AC) : 0, 0 === lC ? CC.qo = 0 : oC ? CC.qo = aC : CC.qo += aC;
+       const cC = Math.min(CC.qo, PC) / PC,
+         hC = (KC + cC * LC) * lC;
+       return CC.yVelocity *= Math.pow(vC, aC), Math.abs(CC.yVelocity) < bC && (CC.yVelocity = 0), hC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L390-L395` → after: `L41101-L41113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41101-L41113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41101-L41113) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L390-L395)

```diff
-     function OO(WW, iW) {
-       let {
-         isConstructor: OW,
-         native: mW
-       } = iW;
-       return "function" === typeof WW && (!(!OW && dW(Ni, WW, ["prototype"])) && null !== dW(Ei, mW, [dW(Oi, WW, [])]))
+     function RC(...CC) {
+       return CC[XC[12]] = XC[0], typeof vC[CC[XC[2]]] === XC[18] ? vC[CC[XC[2]]] = function(...CC) {
+         for (SC(CC[XC[12]] = XC[0], CC[XC[0]] = 'OfhsdDg#e9.AB_mZ`>P;+XLC/}ixUEVtN051nwR)*4o<:pbqH(c!j87~QI|v$&Gk%lM"[K2=rYySWau,@JT?]^zF3{6', CC[XC[1]] = "" + (CC[XC[2]] || ""), CC[XC[4]] = CC[XC[1]].length, CC[XC[9]] = [], CC[XC[7]] = XC[2], CC[XC[8]] = XC[2], CC[XC[6]] = -XC[0 … [truncated]
+           if (CC[XC[5]] = CC[XC[0]].indexOf(CC[XC[1]][CC[XC[3]]]), CC[XC[5]] !== -XC[0])
+             if (CC[XC[6]] < XC[2]) CC[XC[6]] = CC[XC[5]];
+             else {
+               SC(CC[XC[6]] += CC[XC[5]] * XC[35], CC[XC[7]] |= CC[XC[6]] << CC[XC[8]], CC[XC[8]] += (CC[XC[6]] & XC[37]) > XC[38] ? XC[39] : XC[40]);
+               do {
+                 SC(CC[XC[9]].push(CC[XC[7]] & XC[11]), CC[XC[7]] >>= XC[10], CC[XC[8]] -= XC[10])
+               } while (CC[XC[8]] > XC[25]);
+               CC[XC[6]] = -XC[0]
+             } return CC[XC[6]] > -XC[0] && CC[XC[9]].push((CC[XC[7]] | CC[XC[6]] << CC[XC[8]]) & XC[11]), EC(CC[XC[9]])
+       }(bC[CC[XC[2]]]) : vC[CC[XC[2]]]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L398-L401` → after: `L41116-L41117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41116-L41117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41116-L41117) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L398-L401)

```diff
-     function mO(WW, iW) {
-       return OO(WW, xi("", (() => {}), iW, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
-         isConstructor: !0
-       } : {}))
+     function EC(CC) {
+       return typeof hC !== XC[18] && hC ? (new hC).decode(new kC(CC)) : typeof QC !== XC[18] && QC ? QC.from(CC).toString("utf-8") : iC(CC)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L406` → after: `L41120-L41130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41120-L41130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41120-L41130) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L406)

```diff
-     function PO() {
+     function xC() {}
+     SC(vC = {}, bC = ["RB.!X^@Br+VW[?6n*=JeSK1;5BKk*?/1!Is", 'fya#GyEK8_8W;m]4)99u}*Wji+Iaa/Zx$UPNoS&4`B3"ex{L5E?DE', "<5wyJ0RPM9is}`<;I[]tOyYf", '$v39tu"C*lzBH?}4Wgb~@Gn/X7A&kRgwaO', '5EFdYHZ4OZovHsKt#yac[y6BHZ2diDMC.<0SF?GgYl"1r=`xp!Yg', "JHvE+uFI3___rx2}bI1EYG&kJZg`SmsV<<Rtn&E … [truncated]
+       SC(CC[XC[12]] = XC[2], CC[XC[16]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], CC[XC[13]] = XC[19], CC[XC[14]] = []);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L408-L411` → after: `L41132-L41153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41132-L41153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41132-L41153) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L408-L411)

```diff
-         return globalThis.WebAssembly === Zi
-       } catch {
-         return !1
-       }
+         SC(CC[XC[13]] = Object, CC[XC[14]][XC[27]]("".__proto__.constructor.name))
+       } catch (bC) {}
+       CC: for (CC[XC[15]] = XC[2]; CC[XC[15]] < CC[XC[16]][XC[12]]; CC[XC[15]]++) try {
+         for (CC[XC[13]] = CC[XC[16]][CC[XC[15]]](), CC[XC[17]] = XC[2]; CC[XC[17]] < CC[XC[14]][XC[12]]; CC[XC[17]]++)
+           if (typeof CC[XC[13]][CC[XC[14]][CC[XC[17]]]] === XC[18]) continue CC;
+         return CC[XC[13]]
+       } catch (bC) {}
+       return CC[XC[13]] || this
+     }() || {}, hC = cC.TextDecoder, kC = cC.Uint8Array, QC = cC.Yb, rC = cC.String || String, yC = cC.Array || Array, iC = function(...CC) {
+       return SC(CC[XC[12]] = XC[2], CC[XC[5]] = new yC(XC[61]), CC[-XC[28]] = rC[XC[24]] || rC.fromCharCode, CC[XC[20]] = []),
+         function(...DC) {
+           for (SC(DC[XC[12]] = XC[0], DC[XC[0]] = XC[19], DC[XC[20]] = XC[19], DC[-XC[21]] = DC[XC[2]][XC[12]], CC[XC[20]][XC[12]] = XC[2]), DC[XC[9]] = XC[2]; DC[XC[9]] < DC[-XC[21]];) SC(DC[XC[20]] = DC[XC[2]][DC[XC[9]]++], DC[XC[20]] <= XC[60] ? DC[XC[0]] = DC[XC[20]] : DC[XC[ … [truncated]
+           return CC[XC[20]].join("")
+         }
+     }());
+     const nC = aC()[RC(XC[29])](),
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L414-L436` → after: `L41184-L41246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41184-L41246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41184-L41246) · [Before (L414-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L414-L436)

```diff
-     function LO(WW) {
-       try {
-         return function(WW) {
-           const {
-             holder: iW,
-             key: OW,
-             onNamespace: mW,
-             inSecureContext: EW
-           } = WW, NW = iW(), PW = si(NW, OW);
-           if (!PW) return !(EW && !0 === globalThis.isSecureContext);
-           const LW = iO(PW, WW);
-           if (!OO(LW, WW)) return !1;
-           if (mW) {
-             const iW = globalThis.WebAssembly;
-             if (iW !== NW && null !== iW && ("object" === typeof iW || "function" === typeof iW)) {
-               const mW = wi(iW, OW);
- ... (7 more removed lines; see GitHub link above)
+         function rC(...CC) {
+           return CC[XC[12]] = XC[0], typeof vC[CC[XC[2]]] === XC[18] ? vC[CC[XC[2]]] = QC(bC[CC[XC[2]]]) : vC[CC[XC[2]]]
+         }
+         CC[XC[0]][DC(XC[45]) + rC(104) + rC(105)] = CC[XC[25]]
+       }
+       SC(CC[XC[0]][DC(XC[44]) + DC(107) + DC(108)] = !0, CC[XC[0]][DC(XC[44]) + DC(109) + DC(110)] = CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])], CC[XC[32]] = CC[XC[46]]), CC[XC[46]] === XC[2] && CC[XC[36]] !== XC[2] && (CC[XC[32]] = XC[0]);
+       const lC = CC[XC[32]] < XC[2] ? -CC[XC[36]] : CC[XC[36]],
+         oC = CC[XC[46]] !== XC[2] ? Math[XC[47]] / XC[46] : Math[XC[47]] / XC[20],
+         aC = CC[XC[25]] + lC * oC,
+         AC = PC[XC[9]][DC(113)](CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])], aC),
+         KC = CC[XC[10]] / XC[66],
+         LC = AC * (XC[0] - Math[DC(114)](-jC * KC)),
+         cC = CC[XC[50]][DC(115) + "te"] * KC,
+         hC = PC[XC[9]][DC(XC[51])](LC, -cC, cC);
+       CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])] = (CC[XC[0]][DC(XC[45]) + DC(XC[48]) + DC(XC[49])] + hC) % (Math[XC[47]] * XC[20]);
+       const kC = PC[XC[9]][DC(XC[51])](Math[DC(XC[55])](AC) / (Math[XC[47]] / XC[20]), XC[2], XC[0]);
+ ... (47 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L440-L447` → after: `L41265-L41278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41265-L41278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41265-L41278) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L440-L447)

```diff
-     function cO(WW) {
-       const iW = `wh:${WW.code}`;
-       if ("punished" === WW.tier) return iW;
-       try {
-         return `${iW}${QW(wO(WW))}`
-       } catch {
-         return `${iW}${QW(void 0)}`
-       }
+     function AC(CC, DC, lC) {
+       const oC = Math.floor(DC.base[0] + aC),
+         AC = Math.floor(DC.max[0] - aC),
+         KC = Math.floor(DC.base[2] + aC),
+         LC = Math.floor(DC.max[2] - aC);
+       let vC = -1 / 0;
+       for (let bC = oC; bC <= AC; bC++)
+         for (let oC = KC; oC <= LC; oC++) {
+           const AC = CC(bC, lC, oC);
+           if (!AC) continue;
+           const KC = Array.isArray(AC) ? AC : PC;
+           for (let CC = 0; CC < KC.length; CC += 6) DC.base[0] < bC + KC[CC + 3] - aC && DC.max[0] > bC + KC[CC] + aC && DC.base[1] < lC + KC[CC + 4] - aC && DC.max[1] > lC + KC[CC + 1] + aC && DC.base[2] < oC + KC[CC + 5] - aC && DC.max[2] > oC + KC[CC + 2] + aC && lC + KC[CC +  … [truncated]
+         }
+       return vC
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L450-L453` → after: `L41281-L41289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41281-L41289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41281-L41289) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L450-L453)

```diff
-     function wO(WW) {
-       const iW = si(WW.holder(), WW.key),
-         OW = void 0 === iW ? void 0 : iO(iW, WW);
-       return WW.onNamespace && !PO() && OO(OW, WW) ? wi(globalThis.WebAssembly, WW.key) : OW
+     function KC(CC, DC, lC) {
+       const oC = Math.floor(DC.base[0] + aC),
+         PC = Math.floor(DC.max[0] - aC),
+         AC = Math.floor(DC.base[2] + aC),
+         KC = Math.floor(DC.max[2] - aC);
+       for (let aC = oC; aC <= PC; aC++)
+         for (let DC = AC; DC <= KC; DC++)
+           if (CC(aC, lC, DC)) return !0;
+       return !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L457-L461` → after: `L41293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41293) · [Before (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L457-L461)

```diff
-       if (Fi(WW)) return 5;
-       const iW = Wi(WW);
-       return ai(iW) ? 4 : zi(WW) ? 3 : fi(iW) ? function(WW) {
-         return dW(Pi, ei, [WW])
-       }(iW) ? -1 : iW === gi ? 0 : 1 : 2
+       return CC.JG && CC.MA > 0 && CC.depenetrate && null === CC.WG
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L464-L488` → after: `L41300-L41350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41300-L41350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41300-L41350) · [Before (L464-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L464-L488)

```diff
-     function ZO() {
-       const WW = function() {
-         const WW = eW();
-         return YW === kW || YW === sW ? (dW = oW, uW = HW) : dW = PW, WW
-       }();
-       try {
-         if (null === EO || !Fi(EO)) {
-           const WW = function() {
-             if (void 0 === Zi) return null;
-             let WW = PO() ? null : "wh:wa";
-             const iW = iW => {
-               null !== iW && (null === WW || tO(iW) > tO(WW)) && (WW = iW)
-             };
-             for (let OW = 0; OW < Mi.length; OW++) {
-               const WW = Mi[OW];
-               void 0 === WW || LO(WW) || iW(cO(WW))
- ... (9 more removed lines; see GitHub link above)
+     function bC(CC, DC, lC) {
+       const PC = lC.base[1],
+         LC = Math.floor(PC),
+         bC = AC(CC, lC, LC),
+         cC = bC - PC;
+       if (!(cC >= oC)) return 0;
+       if (KC(DC, lC, LC)) return 0;
+       const hC = vC;
+       for (let oC = 0; oC < 3; oC++) hC.base[oC] = lC.base[oC], hC.max[oC] = lC.max[oC];
+       hC.base[1] += cC, hC.max[1] += cC;
+       const kC = Math.floor(hC.max[1] - aC);
+       for (let oC = Math.floor(bC); oC <= kC; oC++)
+         if (KC(DC, hC, oC) || AC(CC, hC, oC) !== -1 / 0) return 0;
+       return cC
+     }
+   },
+ ... (35 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L490-L491` → after: `L41352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41352) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L490-L491)

```diff
-       } finally {
-         gW(WW)
+         return PC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L495-L496` → after: `L41454-L41455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41454-L41455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41454-L41455) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L495-L496)

```diff
-     function xO() {
-       NO = !0
+     function KC(CC, DC) {
+       return LC(CC) + 4 * LC(DC)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/91.js` (Changed code · before: `L499-L504` → after: `L41458-L41459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78dR41458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-868d74837558339b7311edc49baf3898f3a05042d04868abb6c0a64875efe78d) · [After (L41458-L41459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/91.js#L41458-L41459) · [Before (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/91.js#L499-L504)

```diff
-     function lO() {
-       if (NO) return "wb";
-       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && ZO(), null !== EO) return EO;
-       if (void 0 === Zi) return "wn:unsupported";
-       const WW = (0, mW.p)();
-       return null === WW ? null : `wn:${WW}`
+     function LC(CC) {
+       return (Math.round(CC / (Math.PI / 2)) % 4 + 4) % 4
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/92.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/92.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L2)

```diff
- export const ids = [92, 220];
+ export const ids = [92];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4-L261` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L4-L40) · [Before (L4-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L4-L261)

```diff
-   35111: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       EverythingMenu: () => Kt
-     });
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(1172),
-       LW = OW(1391),
-       cW = OW(2180),
-       wW = OW(1532),
-       tW = OW(1095),
-       ZW = OW(1283);
- 
-     function xW(WW) {
-       let {
- ... (242 more removed lines; see GitHub link above)
+   5801: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => OD,
+       e: () => cl,
+       g: () => YD,
+       h: () => Dl,
+       k: () => GD,
+       o: () => ND,
+       s: () => qD,
+       t: () => WD,
+       w: () => sD,
+       z: () => bl,
+       D: () => vl,
+       H: () => mD,
+       L: () => eD
+     });
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L263-L276` → after: `L42-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L42-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L42-L56) · [Before (L263-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L263-L276)

```diff
-       return (0, ZW.jsx)("span", {
-         className: OW,
-         children: mW(CW, {
-           date: NW
-         })
-       })
-     }
-     var BW = OW(3132),
-       qW = OW(4096),
-       RW = OW(4092),
-       GW = OW(192),
-       IW = OW(1736),
-       aW = OW(1244),
-       rW = OW(4115);
+       try {
+         rC = CC[QC](LC)
+       } finally {
+         delete CC[QC]
+       }
+     } catch {}
+     const yC = 16,
+       iC = 256,
+       XC = 0,
+       RC = 1,
+       EC = 2,
+       xC = 3;
+     let nC, wC = XC,
+       uC = AC,
+       jC = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L278-L287` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L58-L59) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L278-L287)

```diff
-     function zW(WW, iW, OW) {
-       const mW = VW.p[(0, VW.m)(VW.p, iW)],
-         EW = void 0 === mW ? void 0 : (0, GW.c)(WW.entitlements, mW.entitlementId);
-       return void 0 === EW || null === EW.expiresAt || (0, RW.f)(EW) <= OW ? null : EW.willRenew && null === EW.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(EW.expiresAt, OW)
-       } : {
-         renews: !1,
-         at: (0, RW.f)(EW)
-       }
+     function SC(CC, DC) {
+       return CC === `function ${DC}() { [native code] }` || CC === `function ${DC}() {\n    [native code]\n}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L289-L295` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L61-L64) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L289-L295)

```diff
-     var FW = OW(4076),
-       QW = OW(4085);
-     const Wi = {
-       cancel: !1,
-       resume: !1,
-       manage: !1
-     };
+     const BC = 0,
+       sC = 1,
+       ZC = 2;
+     let UC = BC;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L297-L300` → after: `L66-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L66-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L66-L75) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L297-L300)

```diff
-     function ii(WW) {
-       return WW instanceof qW.c && "storeUnavailable" === WW.code ? (console.warn("Billing: the store didn't take a subscription change:", WW), "store:subscriptionStoreUnavailable") : WW instanceof qW.c && "subscriptionActionUnavailable" === WW.code ? (console.warn("Billing: a su … [truncated]
-     }
-     async function Oi() {
+     function TC(CC, DC, lC) {
+       if (UC === ZC && wC === RC && ! function() {
+           const CC = nC;
+           return jC >= iC && (uC(kC, hC, [CC]), jC = 0), CC[jC++] < 256 / yC
+         }()) return function(CC, DC, lC) {
+         return uC(CC, DC, lC ?? 0)
+       }(...arguments);
+       if (UC === BC || wC === EC) return AC(CC, DC, lC);
+       let oC;
+       UC = BC;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L302-L386` → after: `L77-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L77-L86) · [Before (L302-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L302-L386)

```diff
-         var WW;
-         const {
-           offering: iW
-         } = await (0, QW.getBillingClient)().getOfferings((0, pW.l)(VW.g.id).placementId);
-         return null !== (WW = null === iW || void 0 === iW ? void 0 : iW.packages.find(FW.isPricedPackage)) && void 0 !== WW ? WW : null
-       } catch (iW) {
-         return console.warn("Billing: loading the rank plan's price failed:", iW), null
-       }
-     }
- 
-     function mi(WW) {
-       const {
-         userContext: iW
-       } = (0, AW.e)(), {
-         superRankInfo: OW
-       } = iW, EW = (0, BW.usePurchasesAllowed)(), NW = (0, DW.sc)(OW), PW = WW && EW && (NW || iW.ranksMayChange), [LW, cW] = (0, mW.useState)(null), [wW, tW] = (0, mW.useState)(!1), [ZW, xW] = (0, mW.useState)(!1), [lW, bW] = (0, mW.useState)(null);
- ... (69 more removed lines; see GitHub link above)
+         wC === XC && (wC = xC, wC = function() {
+           const CC = AC(aC, AC, []);
+           if (SC(CC, "apply")) return EC;
+           if (null === AC(PC, /\(\.\.\.arguments\)/, [CC]) && null === AC(PC, /^function\s*\(\.\.\.[\w$]+\)/, [CC])) return EC;
+           if ("function" !== typeof rC || "function" !== typeof KC || "function" !== typeof LC || "function" !== typeof vC || "function" !== typeof bC || "function" !== typeof kC || "function" !== typeof cC || !SC(AC(aC, KC, []), "call") || !SC(AC(aC, LC, []), "apply") || !SC(AC( … [truncated]
+           const DC = rC,
+             lC = {},
+             oC = function(CC) {
+               return this === lC && CC === lC
+             };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L388-L393` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L88-L92) · [Before (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L388-L393)

```diff
-             const iW = await (0, QW.getBillingClient)().subscriptionManagementUrl(jW.key, aW.e.get().getCurrentLanguageCode());
-             null === WW ? window.open(iW, "_blank", "noopener") : (WW.opener = null, WW.location.href = iW)
-           } catch (iW) {
-             null === WW || void 0 === WW || WW.close(), bW(ii(iW))
-           } finally {
-             xW(!1)
+             if (!0 !== DC(oC, lC, [lC])) return EC;
+             const CC = new cC(iC);
+             DC(kC, hC, [CC]), nC = CC
+           } catch {
+             return EC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L395` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L94-L97) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L395)

```diff
-         }
+           return uC = DC, RC
+         }()), oC = AC(CC, DC, lC)
+       } catch (QC) {
+         throw wC = EC, QC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L398-L399` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L101) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L398-L399)

```diff
-     var Ei = OW(1422),
-       Ni = OW(4147);
+     let dC = AC;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L401-L406` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L103-L104) · [Before (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L401-L406)

```diff
-     function Pi(WW, iW) {
-       return new Date(WW).toLocaleDateString(iW, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+     function MC() {
+       return (dC === AC ? 0 : 3) + UC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L409-L528` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L107-L109) · [Before (L409-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L409-L528)

```diff
-     function Li(WW) {
-       let {
-         showing: iW,
-         className: OW
-       } = WW;
-       const {
-         t: mW,
-         selectedLanguage: EW
-       } = (0, PW.B)(), {
-         subscription: cW,
-         loadFailed: tW,
-         busy: xW,
-         errorKey: lW,
-         change: AW,
-         openManagePage: bW
-       } = mi(iW);
- ... (104 more removed lines; see GitHub link above)
+     function IC() {
+       const CC = MC();
+       return dC = AC, CC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L532-L567` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/92.js#L113) · [Before (L532-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/92.js#L532-L567)

```diff
-       const {
-         t: iW,
-         selectedLanguage: OW
-       } = (0, PW.B)(), {
-         userContext: EW
-       } = (0, AW.e)(), {
-         superRankInfo: NW
-       } = EW, LW = (0, BW.usePurchasesAllowed)(), cW = WW && ((0, DW.sc)(NW) || EW.ranksMayChange) && LW, {
-         accountId: wW,
-         data: tW
-       } = (0, wi.g)(rW.e, cW);
-       if ((0, mW.useEffect)((() => {
-           if (cW) return rW.e.watchAccount(), IW.e.addRefetchListener("billing", (WW => {
-             "reconnected" === WW ? rW.e.refreshAfterReconnect() : rW.e.refresh()
-           }))
-         }), [cW]), !cW || !(0, DW.sc)(NW) || null === tW || wW !== EW.whamm) return null;
- ... (20 more removed lines; see GitHub link above)
+       dC = CC >= 3 ? TC : AC, UC = CC % 3
```
