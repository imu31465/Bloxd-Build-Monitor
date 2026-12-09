# Changed — Bundle Modifications Report (Part 077 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `77 / 133` (**379** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/725.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299)

#### 1. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L4-L68` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/725.js#L4-L9) · [Before (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/725.js#L4-L68)

```diff
-   68360: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       A: () => wP,
-       B: () => gP,
-       C: () => IP,
-       X: () => jP
-     });
-     var AP = RP(57775),
-       fP = (PP, JP) => PP.order - JP.order;
- 
-     function sP(PP, JP, RP) {
-       PP.pendingDisposers.set(JP, RP)
-     }
- 
-     function SP(PP, JP, RP) {
-       RP && PP.pendingDisposers.get(JP) === RP && PP.pendingDisposers.delete(JP)
- ... (49 more removed lines; see GitHub link above)
+   68535: (tt, pt, ht) => {
+     function Lt(tt, pt, ht, Lt, Rt, At, bt) {
+       const Ut = pt,
+         Gt = Lt,
+         et = ht;
+       tt[et + 0] = Ut[Gt + 0], tt[et + 1] = Ut[Gt + 1], tt[et + 2] = Ut[Gt + 2], tt[et + 3] = Ut[Gt + 3], tt[et + 4] = Ut[Gt + 4], tt[et + 5] = Ut[Gt + 5], tt[et + 6] = Ut[Gt + 6], tt[et + 7] = Ut[Gt + 7], tt[et + 8] = Ut[Gt + 8], tt[et + 9] = Ut[Gt + 9], tt[et + 10] = Ut[Gt + 10 … [truncated]
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L72-L257` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/725.js#L13-L17) · [Before (L72-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/725.js#L72-L257)

```diff
-       const JP = {
-           Yy: !1,
-           error: null,
-           active: new Set,
-           chains: new WeakMap,
-           generations: new WeakMap,
-           installed: new WeakMap,
-           installedMeshes: new Set,
-           pendingDisposers: new WeakMap,
-           tail: null
-         },
-         RP = PP,
-         wP = {
-           queue: (RP, IP) => {
-             const gP = (JP.generations.get(IP) ?? 0) + 1,
-               jP = IP.material;
- ... (170 more removed lines; see GitHub link above)
+       return (pt, ht, Rt, At) => {
+         const bt = tt.camera;
+         if (!bt) return void Lt(pt, ht, Rt, At, 0, 0, 0);
+         const Ut = bt.worldMatrix;
+         Lt(pt, ht, Rt, At, Ut[12], Ut[13], Ut[14])
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/725.js` (Changed code · before: `L260-L289` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5a6c54e83e6e0873e6b42df767081e789c165211fea12f86c5504589d3db3299) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/725.js#L20-L23) · [Before (L260-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/725.js#L260-L289)

```diff
- 
-     function zP(PP, JP, RP) {
-       yP(PP, JP, RP)
-     }
- 
-     function pP(PP, JP, RP, AP, fP, sP) {
-       return !JP.Yy && JP.generations.get(AP) === sP && PP.meshes.includes(AP) && AP.material === fP && fP._buildGroup === RP
-     }
- 
-     function xP(PP, JP, RP, fP) {
-       const sP = PP._meshDisposables.get(RP);
-       if (sP && sP !== fP) {
-         PP._meshDisposables.delete(RP);
-         for (const PP of sP) PP()
-       }
-       if (fP)
- ... (14 more removed lines; see GitHub link above)
+     ht.r(pt), ht.d(pt, {
+       makePackMeshWorld: () => Rt,
+       packMat4IntoF32WithOffset: () => Lt
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/726.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/726.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/726.js#L4-L76) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/726.js#L4)

```diff
-   68374: (PP, JP, RP) => {
+   68539: (tt, pt, ht) => {
+     function Lt(tt) {
+       return tt.features.has("timestamp-query")
+     }
+ 
+     function Rt(tt) {
+       return Lt(tt) ? {
+         device: tt,
+         markerPipeline: tt.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: tt.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/726.js` (Changed code · before: `L6-L15` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-818a1d29e26e3faefe0cbeb943b162c5a106f5c80c4a91e96701f71efdb72a07) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/726.js#L78-L84) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/726.js#L6-L15)

```diff
-       postprocessVertexShaderWGSL: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "postprocessVertexShader",
-       sP = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
+       createGpuFrameTimer: () => Rt,
+       destroyGpuFrameTimer: () => Gt,
+       gpuFrameTimerBegin: () => At,
+       gpuFrameTimerEnd: () => bt,
+       gpuFrameTimerResolve: () => Ut,
+       gpuTimingSupportedFor: () => Lt
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/727.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/727.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688)

#### 1. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/727.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/727.js#L4)

```diff
-   68398: (PP, JP, RP) => {
+   68543: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       for (const ht of tt._frameGraph._tasks)
+         if (ht?._config && ht._colorAttachment && (ht._config.rt === pt.scRT || ht._config.rst === pt.scRT)) return ht
+     }
+ 
+     function Rt(tt, pt) {
+       const ht = tt._renderingContexts[tt._renderingContexts.length - 1];
+       if (!ht?._frameGraph) return;
+       const Rt = Lt(pt, tt);
+       if (!Rt) return;
+       if (1 === tt.msaaSamples) return void(Rt._config.clr = !1);
+       const At = Rt.enabled;
+       Rt._config.clr = !0, Rt.enabled = !1, pt._beforeRender.unshift((() => {
+         const pt = Lt(ht, tt),
+           bt = pt?._config.rst === tt.scRT && pt._config.rt._colorView;
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/727.js` (Changed code · before: `L6-L15` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f4a99e41b01392b6c4cdf4f6b3f84ea72feb0cab9c38682b7644ca214bfd3688) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/727.js#L24-L25) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/727.js#L6-L15)

```diff
-       lod3DPixelShader: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "lod3DPixelShader",
-       sP = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
+       configureSwapchainOverlayScene: () => Rt
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/728.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/728.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/728.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/728.js#L4-L6)

```diff
-   68400: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       lodCubePixelShader: () => SP
+   68547: (tt, pt, ht) => {
+     ht.d(pt, {
+       createShadowTask: () => At
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/728.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f0b44fecb53457ecf4fe1f81ff1e46d0ccd86d5abd60fd9a43264c8ff0988ae5) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/728.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/728.js#L8-L14)

```diff
-     var AP = RP(44399);
-     const fP = "lodCubePixelShader",
-       sP = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     var Lt = null;
+ 
+     function Rt(tt) {
+       return Lt?.get(tt)
+     }
+ 
+     function At(tt, pt) {
+       const ht = new Set;
+       0;
+       const Lt = {
+         name: "Fm",
+         engine: tt,
+         bK: pt,
+         _passes: [],
+         async _preload() {
+           const tt = [];
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/729.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/729.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/729.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/729.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/729.js#L4)

```diff
-   68408: (PP, JP, RP) => {
+   68550: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/729.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/729.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/729.js#L6)

```diff
-       lodPixelShader: () => SP
+       A: () => et,
+       B: () => mt,
+       C: () => kt,
+       X: () => Tt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/729.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fdbd0e099227a9b8904b1072117a3f048c9cfdb4b0a74f77ba33b5b76541ec0) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/729.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/729.js#L8-L14)

```diff
-     var AP = RP(44399);
-     const fP = "lodPixelShader",
-       sP = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     var Lt = ht(57889),
+       Rt = (tt, pt) => tt.order - pt.order;
+ 
+     function At(tt, pt, ht) {
+       tt.pendingDisposers.set(pt, ht)
+     }
+ 
+     function bt(tt, pt, ht) {
+       ht && tt.pendingDisposers.get(pt) === ht && tt.pendingDisposers.delete(pt)
+     }
+     var Ut = null,
+       Gt = null;
+ 
+     function et(tt, pt, ht, Lt) {
+       if (!pt || ht.material !== pt) return Lt ?? Promise.resolve();
+       const Rt = mt(tt, pt._buildGroup, ht);
+ ... (262 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/730.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/730.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143)

#### 1. `bundles/preprod.bloxd.io/chunks/js/730.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/730.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/730.js#L4)

```diff
-   68417: (PP, JP, RP) => {
+   68568: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/730.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/730.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/730.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => SP
+       postprocessVertexShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/730.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d10c609033ad2b95bd79ba8c42325309ab7aa0f1827dea500331f59b2a836143) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/730.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/730.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "lod3DPixelShader",
-       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "postprocessVertexShader",
+       At = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/731.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/731.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/731.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/731.js#L4)

```diff
-   68424: (PP, JP, RP) => {
+   68587: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/731.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/731.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => SP
+       lod3DPixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/731.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c32aac706348ee282352dd80e83b30613408e81ac02df27b1d15306c5516241b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/731.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/731.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "lodCubePixelShader",
-       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lod3DPixelShader",
+       At = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/732.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/732.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/732.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/732.js#L4)

```diff
-   68430: (PP, JP, RP) => {
+   68594: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/732.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/732.js#L6)

```diff
-       lodPixelShaderWGSL: () => SP
+       lodCubePixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/732.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5ed410a56b889abffea21ab3de399f7f2e340e179e0f0c6cea56fb1437304e36) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/732.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/732.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "lodPixelShader",
-       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lodCubePixelShader",
+       At = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/733.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/733.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760)

#### 1. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/733.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/733.js#L4)

```diff
-   68435: (PP, JP, RP) => {
+   68597: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/733.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/733.js#L6)

```diff
-       passPixelShaderWGSL: () => SP
+       lodPixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/733.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-baa449586d743d841518075912caa133a0058f1fd312a3bea64b6bed44460760) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/733.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/733.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "passPixelShader",
-       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lodPixelShader",
+       At = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/734.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/734.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/734.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/734.js#L4)

```diff
-   68444: (PP, JP, RP) => {
+   68602: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/734.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/734.js#L6)

```diff
-       passPixelShader: () => SP
+       lod3DPixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/734.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6478649f0e2bbddfd1894eaeb43b58466f65c6a409e816839b25eac5fc4b5e92) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/734.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/734.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "passPixelShader",
-       sP = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lod3DPixelShader",
+       At = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/735.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/735.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326)

#### 1. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/735.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/735.js#L4)

```diff
-   68447: (PP, JP, RP) => {
+   68604: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/735.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/735.js#L6)

```diff
-       passCubePixelShaderWGSL: () => SP
+       lodCubePixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/735.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0ae0421ade12b5bb8d63d7b4e5418f115c15761487adb5bdd6348e61f8513326) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/735.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/735.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "passCubePixelShader",
-       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lodCubePixelShader",
+       At = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/736.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/736.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/736.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/736.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/736.js#L4)

```diff
-   68456: (PP, JP, RP) => {
+   68612: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/736.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/736.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/736.js#L6)

```diff
-       passCubePixelShader: () => SP
+       lodPixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/736.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ece5a314aa157b5a0c466288342da93ee5b339fc55ac1594ebfa3ba2dab6b1d9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/736.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/736.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "passCubePixelShader",
-       sP = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lodPixelShader",
+       At = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/737.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/737.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/737.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/737.js#L4)

```diff
-   68476: (PP, JP, RP) => {
+   68621: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/737.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/737.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => SP
+       passPixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/737.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aca4ac14f60f60e5ba049aa1f3fad6fdf912759438c5c69761e73e4edb971ab6) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/737.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/737.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "fxaaPixelShader",
-       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "passPixelShader",
+       At = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/738.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/738.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393)

#### 1. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/738.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/738.js#L4)

```diff
-   68482: (PP, JP, RP) => {
+   68629: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/738.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/738.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => SP
+       passPixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/738.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5211dda6e5e86396a8d3821da4b820a44f20708251cfc41794046d4738913393) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/738.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/738.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "fxaaVertexShader",
-       sP = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "passPixelShader",
+       At = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/739.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/739.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26)

#### 1. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/739.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/739.js#L4)

```diff
-   68485: (PP, JP, RP) => {
+   68638: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/739.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/739.js#L6)

```diff
-       fxaaPixelShader: () => SP
+       passCubePixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/739.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ee6cffd8731cf63e417df1714b0a48a283b5ca881bb91a675fb60db4108dee26) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/739.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/739.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "fxaaPixelShader",
-       sP = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "passCubePixelShader",
+       At = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/740.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/740.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534)

#### 1. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/740.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/740.js#L4)

```diff
-   68489: (PP, JP, RP) => {
+   68647: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/740.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/740.js#L6)

```diff
-       fxaaVertexShader: () => SP
+       passCubePixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/740.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1db0457072739545262517c9ac62a933f108f61a55191365906c6d0729930534) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/740.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/740.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "fxaaVertexShader",
-       sP = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "passCubePixelShader",
+       At = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/741.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/741.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770)

#### 1. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/741.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/741.js#L4-L18)

```diff
-   68500: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     RP(57942), RP(57945);
-     const fP = "pbrUboDeclaration",
-       sP = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68522: (PP, JP, RP) => {
+   68658: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/741.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/741.js#L20)

```diff
-       pbrPixelShader: () => DR
+       fxaaPixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/741.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a71b9ea7ef0d71b56431cd6c745b5f4e651735de53713d80cdeafc8422c8770) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/741.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/741.js#L22-L242)

```diff
-     var AP = RP(44399),
-       fP = RP(58148),
-       sP = RP(58156),
-       SP = RP(58159),
-       GP = RP(58143);
-     const lP = "pbrFragmentDeclaration",
-       wP = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     AP.c.IncludesShadersStore[lP] || (AP.c.IncludesShadersStore[lP] = wP);
-     const IP = {
-       name: lP,
-       shader: wP
-     };
-     var gP = RP(57942),
-       jP = RP(57945),
-       vP = RP(68500),
-       yP = RP(57983),
- ... (205 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "fxaaPixelShader",
+       At = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/742.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/742.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/742.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/742.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/742.js#L4-L6)

```diff
-   68516: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
+   68665: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       fxaaVertexShaderWGSL: () => bt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/742.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b2c7a96a98fb08ecce05347e9283bd736a6d2249610fc0bdaa5dfb6a10a01f2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/742.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/742.js#L8-L195)

```diff
-     var AP = RP(44399);
-     const fP = "harmonicsFunctions",
-       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68567: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "hdrFilteringFunctions",
-       sP = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "fxaaVertexShader",
+       At = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/743.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/743.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aadb7e2030f567e14f8b98d6ab5bc5b04227f0feeffe1c795b77b18651c53be1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/743.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aadb7e2030f567e14f8b98d6ab5bc5b04227f0feeffe1c795b77b18651c53be1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aadb7e2030f567e14f8b98d6ab5bc5b04227f0feeffe1c795b77b18651c53be1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/743.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/743.js#L4-L6)

```diff
-   68516: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
+   68670: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       fxaaPixelShader: () => bt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/743.js` (Changed code · before: `L8-L115` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aadb7e2030f567e14f8b98d6ab5bc5b04227f0feeffe1c795b77b18651c53be1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aadb7e2030f567e14f8b98d6ab5bc5b04227f0feeffe1c795b77b18651c53be1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/743.js#L8-L11) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/743.js#L8-L115)

```diff
-     var AP = RP(44399);
-     const fP = "harmonicsFunctions",
-       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68721: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     RP(57942), RP(57945);
-     const fP = "openpbrUboDeclaration",
- ... (92 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "fxaaPixelShader",
+       At = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/744.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/744.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/744.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/744.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/744.js#L4-L18)

```diff
-   68609: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     RP(58291), RP(58295);
-     const fP = "pbrUboDeclaration",
-       sP = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68623: (PP, JP, RP) => {
+   68672: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/744.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/744.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/744.js#L20)

```diff
-       pbrPixelShaderWGSL: () => yR
+       fxaaVertexShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/744.js` (Changed code · before: `L22-L222` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-90d38311bb3387ab92a9544014c8a0dfece50310de5ebccc00d693adf9c24c5a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/744.js#L8-L11) · [Before (L22-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/744.js#L22-L222)

```diff
-     var AP = RP(44399),
-       fP = RP(58456),
-       sP = RP(58463),
-       SP = RP(58469),
-       GP = RP(58291),
-       lP = RP(58295),
-       wP = RP(68609),
-       IP = RP(58333),
-       gP = RP(68630),
-       jP = RP(58476),
-       vP = RP(58498);
-     const yP = "samplerFragmentAlternateDeclaration",
-       zP = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     AP.c.IncludesShadersStoreWGSL[yP] || (AP.c.IncludesShadersStoreWGSL[yP] = zP);
-     const pP = {
-       name: yP,
- ... (185 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "fxaaVertexShader",
+       At = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/745.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/745.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631)

#### 1. `bundles/preprod.bloxd.io/chunks/js/745.js` (Changed code · before: `L4-L56` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/745.js#L4) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/745.js#L4-L56)

```diff
-   68619: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "harmonicsFunctions",
-       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68667: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
- ... (37 more removed lines; see GitHub link above)
+   68687: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/745.js` (Changed code · before: `L60-L63` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/745.js#L8-L12) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/745.js#L60-L63)

```diff
-     var AP = RP(44399);
-     const fP = "pbrBlockNormalGeometric",
-       sP = "var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-input.vPositionW);\n#ifdef NORMAL\nvar normalW: vec3f=normalize(input.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(input.vPositionW),dpdy(input.vPositionW)))*scene.vEyePosition.w;\n#endif\nvar ge … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "pbrUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/745.js` (Changed code · before: `L69-L73` → after: `L18-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631) · [After (L18-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/745.js#L18-L150) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/745.js#L69-L73)

```diff
-   68676: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
-     });
-     var AP = RP(44399);
+   68710: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       pbrPixelShader: () => Dh
+     });
+     var Lt = ht(44701),
+       Rt = ht(58229),
+       At = ht(58231),
+       bt = ht(58233),
+       Ut = ht(58221);
+     const Gt = "pbrFragmentDeclaration",
+       et = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     Lt.d.IncludesShadersStore[Gt] || (Lt.d.IncludesShadersStore[Gt] = et);
+     const kt = {
+       name: Gt,
+       shader: et
+     };
+ ... (117 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/745.js` (Changed code · before: `L75-L210` → after: `L152-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c91f8604ea7a8a1d6319a371d76ad5fc7d08d99437bb7d6ab1e2e18e7c80b631) · [After (L152-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/745.js#L152-L242) · [Before (L75-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/745.js#L75-L210)

```diff
-       sP = "var reflectanceF0: f32=reflectivityOut.reflectanceF0;var specularEnvironmentR0: vec3f=reflectivityOut.colorReflectanceF0;var specularEnvironmentR90: vec3f= reflectivityOut.reflectanceF90;\n#ifdef ALPHAFRESNEL\nvar reflectance90: f32=fresnelGrazingReflectance(reflectan … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68678: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     RP(68676);
-     const fP = "pbrClusteredLightingFunctions",
-       sP = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nlightData: vec4f,\nsliceRange: vec2u,\nV: vec3f,\nN: vec3f,\nposW: vec3f,\nsurfaceAlbedo: vec3f,\nreflectivityOut: refle … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
- ... (120 more removed lines; see GitHub link above)
+       sp = "float reflectanceF0=reflectivityOut.reflectanceF0;vec3 specularEnvironmentR0=reflectivityOut.colorReflectanceF0;vec3 specularEnvironmentR90=reflectivityOut.colorReflectanceF90;\n#ifdef ALPHAFRESNEL\nfloat reflectance90=fresnelGrazingReflectance(reflectanceF0);specular … [truncated]
+     Lt.d.IncludesShadersStore[Xp] || (Lt.d.IncludesShadersStore[Xp] = sp);
+     const dp = {
+         name: Xp,
+         shader: sp
+       },
+       Wp = "pbrClusteredLightingFunctions",
+       Pp = "#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\n#include<clusteredLightingFunctions>\n#define inline\nlightingInfo computeClusteredLighting(\nsampler2D lightDataTexture,\nsampler2D tileMaskTexture,\nvec4 lightData,\nivec2 sliceRange,\nvec3 V,\nvec3 N,\nvec3 posW, … [truncated]
+     Lt.d.IncludesShadersStore[Wp] || (Lt.d.IncludesShadersStore[Wp] = Pp);
+     const gp = {
+       name: Wp,
+       shader: Pp
+     };
+     var Fp = ht(58325),
+       np = ht(68772),
+       vp = ht(58328);
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/746.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/746.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L4)

```diff
-   68619: (PP, JP, RP) => {
+   68702: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L6)

```diff
-       c: () => SP
+       b: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L8)

```diff
-     var AP = RP(44399);
+     var Lt = ht(44701);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L10-L11` → after: `L10-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L10-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L10-L76) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L10-L11)

```diff
-       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+       At = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68755: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "hdrFilteringFunctions",
+       At = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L17` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L82) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L17)

```diff
-   68769: (PP, JP, RP) => {
+   68787: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L21-L25` → after: `L86-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L86-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L86-L156) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L21-L25)

```diff
-     var AP = RP(44399);
-     RP(58291), RP(58295);
-     const fP = "openpbrUboDeclaration",
-       sP = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "pbrDebug",
+       At = "#if DEBUGMODE>0\nif (vClipSpacePosition.x/vClipSpacePosition.w>=vDebugMode.x) {\n#if DEBUGMODE==1\ngl_FragColor.rgb=vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ngl_FragColor.rgb=vNormalW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif  … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68751: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "pbrDirectLightingFalloffFunctions",
+       At = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
+ ... (55 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L31-L33` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L162-L164) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L31-L33)

```diff
-   68762: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       openpbrVertexShaderWGSL: () => tP
+   68736: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L35-L51` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L166-L169) · [Before (L35-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L35-L51)

```diff
-     var AP = RP(44399),
-       fP = RP(58291),
-       sP = RP(58295),
-       SP = RP(68769),
-       GP = RP(58299),
-       lP = RP(58333),
-       wP = RP(58304),
-       IP = RP(68611),
-       gP = RP(58311),
-       jP = RP(58315),
-       vP = RP(58323),
-       yP = RP(58328),
-       zP = RP(58335),
-       pP = RP(68619);
-     const xP = "openpbrNormalMapVertexDeclaration",
-       LP = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "pbrHelperFunctions",
+       At = "#define MINIMUMVARIANCE 0.0005\n#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\nfloat convertRoughnessToAverageSlope(float roughness)\n{return square(roughness)+MINIMUMVARIANCE;}\nfloat fresnelGrazingReflectance(float reflect … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L55-L74` → after: `L173-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L173-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L173-L182) · [Before (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L55-L74)

```diff
-     };
-     var ZP = RP(58347),
-       nP = RP(58350),
-       DP = RP(58353),
-       TP = RP(58362),
-       hP = RP(58365),
-       aP = RP(58373),
-       YP = RP(58377),
-       iP = RP(58379),
-       WP = RP(58382),
-       mP = RP(58390),
-       OP = RP(58394),
-       rP = RP(58400),
-       XP = RP(58404),
-       oP = RP(58408),
-       NP = RP(58410),
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   68767: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "pbrIBLFunctions",
+       At = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/746.js` (Changed code · before: `L78-L88` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2bb76bae2236a9e8ef6387519dd5c962e07afcdd0dafeb53f1a479c72e05560d) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/746.js#L186-L195) · [Before (L78-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/746.js#L78-L88)

```diff
-     };
-     var eP = RP(58420),
-       dP = RP(58423),
-       KP = RP(58432),
-       BP = RP(58440),
-       QP = RP(58446);
-     const CP = "openpbrVertexShader",
-       MP = "#define OPENPBR_VERTEX_SHADER\n#include<openpbrUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribu … [truncated]
-     AP.c.ShadersStoreWGSL[CP] || (AP.c.ShadersStoreWGSL[CP] = MP);
-     const UP = [fP.b, sP.b, SP.e, GP.d, lP.b, wP.e, IP.e, gP.e, jP.b, vP.c, yP.e, zP.e, pP.c, HP, ZP.b, nP.b, DP.e, TP.b, hP.d, aP.b, YP.b, iP.e, WP.c, mP.c, OP.e, rP.e, XP.d, oP.e, NP.d, cP.e, qP, eP.b, dP.b, KP.c, BP.d, QP.d];
-     for (const bP of UP) AP.c.IncludesShadersStoreWGSL[bP.name] || (AP.c.IncludesShadersStoreWGSL[bP.name] = bP.shader);
+     }
+   },
+   68723: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "subSurfaceScatteringFunctions",
+       At = "bool testLightingForSSS(float diffusionProfile)\n{return diffusionProfile<1.;}";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/747.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/747.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L4)

```diff
-   68734: (PP, JP, RP) => {
+   68702: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L6)

```diff
-       e: () => SP
+       b: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "openpbrDielectricReflectance",
-       sP = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "harmonicsFunctions",
+       At = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L17-L43` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L17) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L17-L43)

```diff
-   68738: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "openpbrGeometryInfo",
-       sP = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68741: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
- ... (11 more removed lines; see GitHub link above)
+   68912: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L47-L74` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L21-L22) · [Before (L47-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L47-L74)

```diff
-     var AP = RP(44399);
-     const fP = "openpbrSubsurfaceLayerData",
-       sP = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68747: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "openpbrTransmissionLayerData",
-       sP = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
- ... (12 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L77` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L25) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L77)

```diff
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L83` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L31) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L83)

```diff
-   68729: (PP, JP, RP) => {
+   68693: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L87-L90` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L35-L38) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L87-L90)

```diff
-     var AP = RP(44399);
-     const fP = "sceneFragmentDeclaration",
-       sP = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "pbrBRDFFunctions",
+       At = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L96` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L44) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L96)

```diff
-   68725: (PP, JP, RP) => {
+   68905: (tt, pt, ht) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L98` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L46) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L98)

```diff
-       openpbrPixelShader: () => GR
+       openpbrVertexShader: () => hp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L100-L108` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L48-L51) · [Before (L100-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L100-L108)

```diff
-     var AP = RP(44399),
-       fP = RP(58148),
-       sP = RP(58156),
-       SP = RP(58159),
-       GP = RP(68729),
-       lP = RP(58143);
-     const wP = "openpbrFragmentDeclaration",
-       IP = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     AP.c.IncludesShadersStore[wP] || (AP.c.IncludesShadersStore[wP] = IP);
+     var Lt = ht(44701);
+     const Rt = "sceneVertexDeclaration",
+       At = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L113-L124` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L56-L59) · [Before (L113-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L113-L124)

```diff
-     var jP = RP(57942),
-       vP = RP(57945),
-       yP = RP(68721),
-       zP = RP(57983),
-       pP = RP(68524),
-       xP = RP(58166),
-       LP = RP(58171),
-       HP = RP(58189),
-       ZP = RP(68532);
-     const nP = "openpbrFragmentSamplersDeclaration",
-       DP = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     AP.c.IncludesShadersStore[nP] || (AP.c.IncludesShadersStore[nP] = DP);
+     var Ut = ht(58044);
+     const Gt = "openpbrVertexDeclaration",
+       et = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     Lt.d.IncludesShadersStore[Gt] || (Lt.d.IncludesShadersStore[Gt] = et);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L129-L157` → after: `L64-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L64-L79) · [Before (L129-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L129-L157)

```diff
-     var hP = RP(58201),
-       aP = RP(58226),
-       YP = RP(58038),
-       iP = RP(58231),
-       WP = RP(58213),
-       mP = RP(57957),
-       OP = RP(68538),
-       rP = RP(68546),
-       XP = RP(68550),
-       oP = RP(58205),
-       NP = RP(58185),
-       cP = RP(68516),
-       FP = RP(58177),
-       kP = RP(68554),
-       qP = RP(68562),
-       eP = RP(68509),
- ... (13 more removed lines; see GitHub link above)
+     var mt = ht(58053),
+       Tt = ht(58058),
+       Ot = ht(68912),
+       rt = ht(58074),
+       ft = ht(58103),
+       Kt = ht(58078),
+       it = ht(68693),
+       qt = ht(58083),
+       ot = ht(58085),
+       It = ht(58094),
+       Qt = ht(58100),
+       Yt = ht(58107),
+       Bt = ht(68702);
+     const Dt = "openpbrNormalMapVertexDeclaration",
+       Mt = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Lt.d.IncludesShadersStore[Dt] || (Lt.d.IncludesShadersStore[Dt] = Mt);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L162-L274` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L84-L101) · [Before (L162-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L162-L274)

```diff
-     var VP = RP(58196),
-       EP = RP(68734);
-     const uP = "openpbrConductorReflectance",
-       PJ = "#define pbr_inline\nReflectanceParams conductorReflectance(in vec3 baseColor,in vec3 specularColor,in float specularWeight)\n{ReflectanceParams outParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeight;o … [truncated]
-     AP.c.IncludesShadersStore[uP] || (AP.c.IncludesShadersStore[uP] = PJ);
-     const JJ = {
-         name: uP,
-         shader: PJ
-       },
-       RJ = "openpbrAmbientOcclusionFunctions",
-       AJ = "float compute_specular_occlusion(const float n_dot_v,const float metallic,const float ambient_occlusion,const float roughness)\n{float specular_occlusion=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlu … [truncated]
-     AP.c.IncludesShadersStore[RJ] || (AP.c.IncludesShadersStore[RJ] = AJ);
-     const fJ = {
-       name: RJ,
-       shader: AJ
-     };
- ... (97 more removed lines; see GitHub link above)
+     var jt = ht(58119),
+       lt = ht(58121),
+       Xt = ht(58126),
+       st = ht(58128),
+       dt = ht(58130),
+       Wt = ht(58133),
+       ut = ht(58135),
+       Pt = ht(58140),
+       gt = ht(58148),
+       Ft = ht(58150),
+       nt = ht(58157),
+       vt = ht(58166),
+       Zt = ht(58174),
+       yt = ht(58182),
+       Nt = ht(58191);
+     const wt = "openpbrNormalMapVertex",
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/747.js` (Changed code · before: `L279-L285` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebdR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-130f9be660624159b59c04cb01a6b4e7ac2446a16fc17c51b5007df287af9ebd) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/747.js#L106-L115) · [Before (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/747.js#L279-L285)

```diff
-     var RR = RP(58281),
-       AR = RP(68592);
-     const fR = "openpbrPixelShader",
-       sR = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
-     AP.c.ShadersStore[fR] || (AP.c.ShadersStore[fR] = sR);
-     const SR = [fP.c, sP.b, SP.b, GP.c, lP.b, gP, jP.e, vP.c, yP.c, zP.b, pP.d, xP.b, LP.d, HP.b, ZP.e, TP, hP.c, aP.b, YP.b, iP.d, WP.d, mP.c, OP.d, rP.b, XP.c, oP.d, NP.c, cP.d, FP.b, kP.b, qP.b, eP.e, dP.d, KP.d, BP.c, MP, bP, VP.e, EP.e, JJ, fJ, sJ.e, SJ.d, wJ, IJ.b, gJ.d, yJ … [truncated]
-     for (const lR of SR) AP.c.IncludesShadersStore[lR.name] || (AP.c.IncludesShadersStore[lR.name] = lR.shader);
+     var Vt = ht(58203),
+       ct = ht(58205),
+       zt = ht(58208),
+       Et = ht(58210),
+       St = ht(58215);
+     const Jt = "openpbrVertexShader",
+       tp = "#define OPENPBR_VERTEX_SHADER\n#define CUSTOM_VERTEX_EXTENSION\nprecision highp float;\n#include<__decl__openpbrVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#end … [truncated]
+     Lt.d.ShadersStore[Jt] || (Lt.d.ShadersStore[Jt] = tp);
+     const pp = [bt, Ut.d, kt, mt.e, Tt.b, Ot.c, rt.d, ft.b, Kt.d, it.c, qt.c, ot.c, It.c, Qt.b, Yt.e, Bt.b, Ct, jt.e, lt.b, Xt.c, st.c, dt.b, Wt.b, ut.e, Pt.d, gt.c, Ft.d, nt.e, vt.c, Zt.e, yt.c, Nt.d, Ht, Vt.b, ct.d, zt.d, Et.d, St.c];
+     for (const Lp of pp) Lt.d.IncludesShadersStore[Lp.name] || (Lt.d.IncludesShadersStore[Lp.name] = Lp.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/748.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/748.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068)

#### 1. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L4)

```diff
-   68775: (PP, JP, RP) => {
+   68799: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "openpbrDielectricReflectance",
-       sP = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     ht(58374), ht(58380);
+     const Rt = "pbrUboDeclaration",
+       At = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L17-L45` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L18-L20) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L17-L45)

```diff
-   68784: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "openpbrGeometryInfo",
-       sP = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68789: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
- ... (13 more removed lines; see GitHub link above)
+   68818: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       pbrPixelShaderWGSL: () => Kh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L47-L50` → after: `L22-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L22-L35) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L47-L50)

```diff
-     var AP = RP(44399);
-     const fP = "openpbrSubsurfaceLayerData",
-       sP = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701),
+       Rt = ht(58569),
+       At = ht(58571),
+       bt = ht(58577),
+       Ut = ht(58374),
+       Gt = ht(58380),
+       et = ht(68799),
+       kt = ht(58420),
+       mt = ht(68827),
+       Tt = ht(58581),
+       Ot = ht(58607);
+     const rt = "samplerFragmentAlternateDeclaration",
+       ft = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[rt] || (Lt.d.IncludesShadersStoreWGSL[rt] = ft);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L54-L63` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L39-L43) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L54-L63)

```diff
-     }
-   },
-   68796: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "openpbrTransmissionLayerData",
-       sP = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     };
+     var it = ht(68834);
+     const qt = "pbrFragmentSamplersDeclaration",
+       ot = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[qt] || (Lt.d.IncludesShadersStoreWGSL[qt] = ot);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L67-L77` → after: `L47-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L47-L76) · [Before (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L67-L77)

```diff
-     }
-   },
-   68769: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     RP(58291), RP(58295);
-     const fP = "openpbrUboDeclaration",
-       sP = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     };
+     var Qt = ht(58621),
+       Yt = ht(58658),
+       Bt = ht(58466),
+       Dt = ht(58663),
+       Mt = ht(58634),
+       Ct = ht(58402),
+       jt = ht(68839),
+       lt = ht(68843),
+       Xt = ht(68848),
+       st = ht(58627),
+       dt = ht(58599),
+       Wt = ht(68811),
+       ut = ht(58585),
+       Pt = ht(68854),
+       gt = ht(68857),
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L79-L101` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L78-L83) · [Before (L79-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L79-L101)

```diff
-       name: fP,
-       shader: sP
-     }
-   },
-   68772: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       openpbrPixelShaderWGSL: () => sR
-     });
-     var AP = RP(44399),
-       fP = RP(58456),
-       sP = RP(58463),
-       SP = RP(58469),
-       GP = RP(58291),
-       lP = RP(58295),
-       wP = RP(68769),
-       IP = RP(58333),
- ... (7 more removed lines; see GitHub link above)
+         name: zt,
+         shader: Et
+       },
+       Jt = "pbrBlockReflectivity",
+       tp = "struct reflectivityOutParams\n{microSurface: f32,\nroughness: f32,\ndiffuseRoughness: f32,\nreflectanceF0: f32,\nreflectanceF90: vec3f,\ncolorReflectanceF0: vec3f,\ncolorReflectanceF90: vec3f,\n#ifdef METALLICWORKFLOW\nsurfaceAlbedo: vec3f,\nmetallic: f32,\nspecularWe … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Jt] || (Lt.d.IncludesShadersStoreWGSL[Jt] = tp);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L103-L130` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L85-L90) · [Before (L103-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L103-L130)

```diff
-       name: zP,
-       shader: pP
-     };
-     var LP = RP(58508),
-       HP = RP(58525),
-       ZP = RP(58373),
-       nP = RP(58528),
-       DP = RP(58515),
-       TP = RP(58304),
-       hP = RP(68637),
-       aP = RP(68643),
-       YP = RP(68649),
-       iP = RP(58513),
-       WP = RP(58495),
-       mP = RP(68619),
-       OP = RP(58483),
- ... (12 more removed lines; see GitHub link above)
+         name: Jt,
+         shader: tp
+       },
+       hp = "pbrBlockAmbientOcclusion",
+       Lp = "struct ambientOcclusionOutParams\n{ambientOcclusionColor: vec3f,\n#if DEBUGMODE>0 && defined(AMBIENT)\nambientOcclusionColorMap: vec3f\n#endif\n};\n#define pbr_inline\nfn ambientOcclusionBlock(\n#ifdef AMBIENT\nambientOcclusionColorMap_: vec3f,\nvAmbientInfos: vec4f\n … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[hp] || (Lt.d.IncludesShadersStoreWGSL[hp] = Lp);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L135-L137` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L95-L97) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L135-L137)

```diff
-       QP = "openpbrNormalMapFragmentFunctions",
-       CP = "#if defined(GEOMETRY_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)\n#endif\n#if defined(GEOMETRY_COAT_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMA … [truncated]
-     AP.c.IncludesShadersStoreWGSL[QP] || (AP.c.IncludesShadersStoreWGSL[QP] = CP);
+       Ap = "pbrBlockAlphaFresnel",
+       bp = "#ifdef ALPHAFRESNEL\n#if defined(ALPHATEST) || defined(ALPHABLEND)\nstruct alphaFresnelOutParams\n{alpha: f32};fn faceforward(N: vec3<f32>,I: vec3<f32>,Nref: vec3<f32>)->vec3<f32> {return select(N,-N,dot(Nref,I)>0.0);}\n#define pbr_inline\nfn alphaFresnelBlock(\nnorma … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Ap] || (Lt.d.IncludesShadersStoreWGSL[Ap] = bp);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L139-L146` → after: `L99-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L99-L104) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L139-L146)

```diff
-       name: QP,
-       shader: CP
-     };
-     var UP = RP(58501),
-       tP = RP(68775);
-     const bP = "openpbrConductorReflectance",
-       VP = "#define pbr_inline\nfn conductorReflectance(baseColor: vec3f,specularColor: vec3f,specularWeight: f32)->ReflectanceParams\n{var outParams: ReflectanceParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeigh … [truncated]
-     AP.c.IncludesShadersStoreWGSL[bP] || (AP.c.IncludesShadersStoreWGSL[bP] = VP);
+         name: Ap,
+         shader: bp
+       },
+       Gp = "pbrBlockAnisotropic",
+       ep = "#ifdef ANISOTROPIC\nstruct anisotropicOutParams\n{anisotropy: f32,\nanisotropicTangent: vec3f,\nanisotropicBitangent: vec3f,\nanisotropicNormal: vec3f,\n#if DEBUGMODE>0 && defined(ANISOTROPIC_TEXTURE)\nanisotropyMapData: vec3f\n#endif\n};\n#define pbr_inline\nfn aniso … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Gp] || (Lt.d.IncludesShadersStoreWGSL[Gp] = ep);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L151-L153` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L109-L111) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L151-L153)

```diff
-       uP = "openpbrAmbientOcclusionFunctions",
-       PJ = "fn compute_specular_occlusion(n_dot_v: f32,metallic: f32,ambient_occlusion: f32,roughness: f32)->f32\n{let specular_occlusion: f32=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlusion,1.0,metallic*squar … [truncated]
-     AP.c.IncludesShadersStoreWGSL[uP] || (AP.c.IncludesShadersStoreWGSL[uP] = PJ);
+       mp = "pbrBlockReflection",
+       Tp = "#ifdef REFLECTION\nstruct reflectionOutParams\n{environmentRadiance: vec4f\n,environmentIrradiance: vec3f\n#ifdef REFLECTIONMAP_3D\n,reflectionCoords: vec3f\n#else\n,reflectionCoords: vec2f\n#endif\n#ifdef SS_TRANSLUCENCY\n#ifdef USESPHERICALFROMREFLECTIONMAP\n#if !de … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[mp] || (Lt.d.IncludesShadersStoreWGSL[mp] = Tp);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L155-L162` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L113-L118) · [Before (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L155-L162)

```diff
-       name: uP,
-       shader: PJ
-     };
-     var RJ = RP(68784),
-       AJ = RP(68789);
-     const fJ = "openpbrVolumeFunctions",
-       sJ = "struct OpenPBRHomogeneousVolume {extinction_coeff: vec3f, \nss_albedo: vec3f, \nmulti_scatter_color: vec3f, \nabsorption_coeff: vec3f, \nscatter_coeff: vec3f, \nanisotropy: f32, };fn computeOpenPBRTransmissionVolume(\ntransmission_color: vec3f,\ntransmission_depth: f3 … [truncated]
-     AP.c.IncludesShadersStoreWGSL[fJ] || (AP.c.IncludesShadersStoreWGSL[fJ] = sJ);
+         name: mp,
+         shader: Tp
+       },
+       rp = "pbrBlockSheen",
+       fp = "#ifdef SHEEN\nstruct sheenOutParams\n{sheenIntensity: f32\n,sheenColor: vec3f\n,sheenRoughness: f32\n#ifdef SHEEN_LINKWITHALBEDO\n,surfaceAlbedo: vec3f\n#endif\n#if defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)\n,sheenAlbedoScaling: f32\n#endif\n#if defined … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[rp] || (Lt.d.IncludesShadersStoreWGSL[rp] = fp);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L164-L171` → after: `L120-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L120-L125) · [Before (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L164-L171)

```diff
-       name: fJ,
-       shader: sJ
-     };
-     var GJ = RP(58530),
-       lJ = RP(68693);
-     const wJ = "openpbrNormalMapFragment",
-       IJ = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(GEOMETRY_NORMAL)\nvar normalScale: f32=uniforms.vGeometryNormalI … [truncated]
-     AP.c.IncludesShadersStoreWGSL[wJ] || (AP.c.IncludesShadersStoreWGSL[wJ] = IJ);
+         name: rp,
+         shader: fp
+       },
+       ip = "pbrBlockClearcoat",
+       qp = "struct clearcoatOutParams\n{specularEnvironmentR0: vec3f,\nconservationFactor: f32,\nclearCoatNormalW: vec3f,\nclearCoatAARoughnessFactors: vec2f,\nclearCoatIntensity: f32,\nclearCoatRoughness: f32,\n#ifdef REFLECTION\nfinalClearCoatRadianceScaled: vec3f,\n#endif\n#if … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[ip] || (Lt.d.IncludesShadersStoreWGSL[ip] = qp);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L176-L178` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L130-L132) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L176-L178)

```diff
-       jJ = "openpbrBlockNormalFinal",
-       vJ = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
-     AP.c.IncludesShadersStoreWGSL[jJ] || (AP.c.IncludesShadersStoreWGSL[jJ] = vJ);
+       Ip = "pbrBlockIridescence",
+       Qp = "struct iridescenceOutParams\n{iridescenceIntensity: f32,\niridescenceIOR: f32,\niridescenceThickness: f32,\nspecularEnvironmentR0: vec3f};\n#ifdef IRIDESCENCE\nfn iridescenceBlock(\nvIridescenceParams: vec4f\n,viewAngle_: f32\n,specularEnvironmentR0: vec3f\n#ifdef IRI … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Ip] || (Lt.d.IncludesShadersStoreWGSL[Ip] = Qp);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L183-L185` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L137-L139) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L183-L185)

```diff
-       zJ = "openpbrBaseLayerData",
-       pJ = "var base_color=vec3f(0.8);var base_metalness: f32=0.0;var base_diffuse_roughness: f32=0.0;var specular_weight: f32=1.0;var specular_roughness: f32=0.3;var specular_color: vec3f=vec3f(1.0);var specular_roughness_anisotropy: f32=0.0;var specular_ior: f32=1.5;var alpha:  … [truncated]
-     AP.c.IncludesShadersStoreWGSL[zJ] || (AP.c.IncludesShadersStoreWGSL[zJ] = pJ);
+       Bp = "pbrBlockSubSurface",
+       Dp = "struct subSurfaceOutParams\n{specularEnvironmentReflectance: vec3f,\n#ifdef SS_REFRACTION\nfinalRefraction: vec3f,\nsurfaceAlbedo: vec3f,\n#ifdef SS_LINKREFRACTIONTOTRANSPARENCY\nalpha: f32,\n#endif\nrefractionOpacity: f32,\n#endif\n#ifdef SS_TRANSLUCENCY\ntransmittan … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Bp] || (Lt.d.IncludesShadersStoreWGSL[Bp] = Dp);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L190-L194` → after: `L144-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L144-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L144-L157) · [Before (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L190-L194)

```diff
-     var LJ = RP(68796),
-       HJ = RP(68798);
-     const ZJ = "openpbrCoatLayerData",
-       nJ = "var coat_weight: f32=0.0f;var coat_color: vec3f=vec3f(1.0f);var coat_roughness: f32=0.0f;var coat_roughness_anisotropy: f32=0.0f;var coat_ior: f32=1.6f;var coat_darkening: f32=1.0f;var geometry_coat_tangent: vec2f=vec2f(1.0f,0.0f);\n#ifdef COAT_WEIGHT\nvar coatWeightF … [truncated]
-     AP.c.IncludesShadersStoreWGSL[ZJ] || (AP.c.IncludesShadersStoreWGSL[ZJ] = nJ);
+     var Cp = ht(58666),
+       jp = ht(68890),
+       lp = ht(58670);
+     const Xp = "pbrBlockNormalFinal",
+       sp = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Xp] || (Lt.d.IncludesShadersStoreWGSL[Xp] = sp);
+     const dp = {
+       name: Xp,
+       shader: sp
+     };
+     var Wp = ht(58681);
+     const Pp = "pbrBlockLightmapInit",
+       gp = "#ifdef LIGHTMAP\nvar lightmapColor: vec4f=TEXRD(lightmapSampler,lightmapSamplerSampler,fragmentInputs.vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor=vec4f(fromRGBD(lightmapColor),lightmapColor.a);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor=vec4f(toLinear … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Pp] || (Lt.d.IncludesShadersStoreWGSL[Pp] = gp);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L199-L201` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L162-L164) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L199-L201)

```diff
-       TJ = "openpbrThinFilmLayerData",
-       hJ = "#ifdef THIN_FILM\nvar thin_film_weight: f32=uniforms.vThinFilmWeight;var thin_film_thickness: f32=uniforms.vThinFilmThickness.r*1000.0f; \nvar thin_film_ior: f32=uniforms.vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nvar thinFilmWeightFromTexture: f32=TEXRD(thinFilmWeightSa … [truncated]
-     AP.c.IncludesShadersStoreWGSL[TJ] || (AP.c.IncludesShadersStoreWGSL[TJ] = hJ);
+       np = "pbrBlockGeometryInfo",
+       vp = "var NdotVUnclamped: f32=dot(normalW,viewDirectionW);var NdotV: f32=absEps(NdotVUnclamped);var alphaG: f32=convertRoughnessToAverageSlope(roughness);var AARoughnessFactors: vec2f=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#en … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[np] || (Lt.d.IncludesShadersStoreWGSL[np] = vp);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L206-L208` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L169-L171) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L206-L208)

```diff
-       YJ = "openpbrFuzzLayerData",
-       iJ = "var fuzz_weight: f32=0.0f;var fuzz_color: vec3f=vec3f(1.0f);var fuzz_roughness: f32=0.0f;\n#ifdef FUZZ\n#ifdef FUZZ_WEIGHT\nlet fuzzWeightFromTexture: vec4f=TEXRD(fuzzWeightSampler,fuzzWeightSamplerSampler,fragmentInputs.vFuzzWeightUV+uvOffset);\n#endif\n#ifdef FUZZ_C … [truncated]
-     AP.c.IncludesShadersStoreWGSL[YJ] || (AP.c.IncludesShadersStoreWGSL[YJ] = iJ);
+       yp = "pbrBlockReflectance",
+       Np = "#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)\nvar baseSpecularEnvironmentReflectance: vec3f=getReflectanceFromBRDFWithEnvLookup(vec3f(reflectanceF0),vec3f(reflectivityOut.reflectanceF90),environmentBrdf);\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPE … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[yp] || (Lt.d.IncludesShadersStoreWGSL[yp] = Np);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L213-L215` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L176-L178) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L213-L215)

```diff
-       mJ = "openpbrAmbientOcclusionData",
-       OJ = "var ambient_occlusion: vec3f=vec3f(1.0f,1.0f,1.0f);var specular_ambient_occlusion: f32=1.0f;var coat_specular_ambient_occlusion: f32=1.0f;\n#ifdef AMBIENT_OCCLUSION\nvar ambientOcclusionFromTexture: vec3f=TEXRD(ambientOcclusionSampler,ambientOcclusionSamplerSampler,fr … [truncated]
-     AP.c.IncludesShadersStoreWGSL[mJ] || (AP.c.IncludesShadersStoreWGSL[mJ] = OJ);
+       xp = "pbrBlockDirectLighting",
+       Hp = "var diffuseBase: vec3f=vec3f(0.,0.,0.);\n#ifdef SS_TRANSLUCENCY\nvar diffuseTransmissionBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef SPECULARTERM\nvar specularBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef CLEARCOAT\nvar clearCoatBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#i … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[xp] || (Lt.d.IncludesShadersStoreWGSL[xp] = Hp);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L220-L230` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L183-L186) · [Before (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L220-L230)

```diff
-     var XJ = RP(58552);
-     const oJ = "openpbrBackgroundTransmission",
-       NJ = "var slab_translucent_background: vec4f=vec4f(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{let refractionLOD: f32=min(transmission_roughness,0.8)*uniforms.vBackgroundRefractionInfos.x;let lodTexelSize: f32=pow(2.0f,refractionLOD-uniforms.vBackgroundRefractionInfos.x);\ … [truncated]
-     AP.c.IncludesShadersStoreWGSL[oJ] || (AP.c.IncludesShadersStoreWGSL[oJ] = NJ);
-     const cJ = {
-         name: oJ,
-         shader: NJ
-       },
-       FJ = "openpbrEnvironmentLighting",
-       kJ = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvar coatAbsorption=vec3f(1.0f);var coatIblFresnel: f32=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);let hemisphere_avg_fresnel: f32=coatRefle … [truncated]
-     AP.c.IncludesShadersStoreWGSL[FJ] || (AP.c.IncludesShadersStoreWGSL[FJ] = kJ);
+     var cp = ht(58683);
+     const zp = "pbrBlockFinalLitComponents",
+       ap = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvar baseSpecularEnergyConservationFactor: vec3f=getEnergyConservationFactor(vec3f(reflectanceF0),environmentBrdf);var coloredEnergyConservationFactor: vec3f=getEnergyCons … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[zp] || (Lt.d.IncludesShadersStoreWGSL[zp] = ap);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L235-L237` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L191-L193) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L235-L237)

```diff
-       eJ = "openpbrDirectLightingInit",
-       dJ = "#ifdef LIGHT{X}\nvar preInfo{X}: preLightingInfo;var preInfoCoat{X}: preLightingInfo;let lightColor{X}: vec4f=light{X}.vLightDiffuse;var shadow{X}: f32=1.0f;\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X} … [truncated]
-     AP.c.IncludesShadersStoreWGSL[eJ] || (AP.c.IncludesShadersStoreWGSL[eJ] = dJ);
+       Sp = "pbrBlockFinalUnlitComponents",
+       Jp = "var finalDiffuse: vec3f=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nf … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Sp] || (Lt.d.IncludesShadersStoreWGSL[Sp] = Jp);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L242-L244` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L198-L200) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L242-L244)

```diff
-       BJ = "openpbrDirectLighting",
-       QJ = "#ifdef LIGHT{X}\n{var slab_diffuse: vec3f=vec3f(0.f,0.f,0.f);var slab_translucent: vec3f=vec3f(0.f,0.f,0.f);var slab_glossy: vec3f=vec3f(0.f,0.f,0.f);var specularFresnel: f32=0.0f;var specularColoredFresnel: vec3f=vec3f(0.f,0.f,0.f);var slab_metal: vec3f=vec3f(0.f,0.f … [truncated]
-     AP.c.IncludesShadersStoreWGSL[BJ] || (AP.c.IncludesShadersStoreWGSL[BJ] = QJ);
+       ph = "pbrBlockFinalColorComposition",
+       hh = "var finalColor: vec4f= vec4f(\n#ifndef UNLIT\n#ifdef REFLECTION\nfinalIrradiance +\n#endif\n#ifdef SPECULARTERM\nfinalSpecularScaled +\n#endif\n#ifdef SHEEN\nfinalSheenScaled +\n#endif\n#ifdef CLEARCOAT\nfinalClearCoatScaled +\n#endif\n#ifdef REFLECTION\nfinalRadiance … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[ph] || (Lt.d.IncludesShadersStoreWGSL[ph] = hh);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L249-L255` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L205-L211) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L249-L255)

```diff
-     var MJ = RP(58563),
-       UJ = RP(58567),
-       tJ = RP(68701),
-       bJ = RP(58573);
-     const VJ = "openpbrBlockPrePass",
-       EJ = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
-     AP.c.IncludesShadersStoreWGSL[VJ] || (AP.c.IncludesShadersStoreWGSL[VJ] = EJ);
+     var Rh = ht(58685),
+       Ah = ht(58691),
+       bh = ht(68894),
+       Uh = ht(58697);
+     const Gh = "pbrBlockPrePass",
+       eh = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Gh] || (Lt.d.IncludesShadersStoreWGSL[Gh] = eh);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/748.js` (Changed code · before: `L260-L266` → after: `L216-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c829d18fafb5bf2eacd71e3202f4b7ee836730872237921a5b1dc8e63dff3068) · [After (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/748.js#L216-L222) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/748.js#L260-L266)

```diff
-     var PR = RP(58576),
-       JR = RP(68709);
-     const RR = "openpbrPixelShader",
-       AR = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<openpbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n# … [truncated]
-     AP.c.ShadersStoreWGSL[RR] || (AP.c.ShadersStoreWGSL[RR] = AR);
-     const fR = [fP.e, sP.d, SP.b, GP.b, lP.b, wP.e, IP.b, gP.c, jP.e, vP.d, yP.c, xP, LP.c, HP.b, ZP.b, nP.d, DP.d, TP.e, hP.d, aP.c, YP.b, iP.c, WP.c, mP.c, OP.b, rP.b, XP.d, oP.e, NP.e, cP.c, FP.d, kP.c, qP.d, eP.c, BP, MP, UP.b, tP.e, EP, JJ, RJ.c, AJ.e, SJ, GJ.d, lJ.b, gJ, yJ … [truncated]
-     for (const SR of fR) AP.c.IncludesShadersStoreWGSL[SR.name] || (AP.c.IncludesShadersStoreWGSL[SR.name] = SR.shader);
+     var mh = ht(58699),
+       Th = ht(68899);
+     const Oh = "pbrPixelShader",
+       rh = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<pbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n#include< … [truncated]
+     Lt.d.ShadersStoreWGSL[Oh] || (Lt.d.ShadersStoreWGSL[Oh] = rh);
+     const fh = [Rt.d, At.d, bt.c, Ut.c, Gt.d, et.e, kt.c, mt.b, Tt.d, Ot.c, Kt, it.d, It, Qt.d, Yt.d, Bt.b, Dt.b, Mt.c, Ct.c, jt.e, lt.b, Xt.d, st.e, dt.d, Wt.d, ut.c, Pt.d, gt.e, Ft.c, nt.e, vt.c, Zt.d, yt.b, Nt.c, wt.b, xt.b, Ht.d, Vt.b, ct.d, St, pp, Rp, Up, kp, Op, Kp, op, Yp … [truncated]
+     for (const ih of fh) Lt.d.IncludesShadersStoreWGSL[ih.name] || (Lt.d.IncludesShadersStoreWGSL[ih.name] = ih.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/749.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/749.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2c931d4df5ff20214848178bd84a039c0a553cce2cbce48938cbdec47101c581)

#### 1. `bundles/preprod.bloxd.io/chunks/js/749.js` (Changed code · before: `L4-L11` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2c931d4df5ff20214848178bd84a039c0a553cce2cbce48938cbdec47101c581R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2c931d4df5ff20214848178bd84a039c0a553cce2cbce48938cbdec47101c581) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/749.js#L4-L210) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/749.js#L4-L11)

```diff
-   68821: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       textureMergerPixelShaderWGSL: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "textureMergerPixelShader",
-       sP = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+   68811: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "harmonicsFunctions",
+       At = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68865: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/750.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/750.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200)

#### 1. `bundles/preprod.bloxd.io/chunks/js/750.js` (Changed code · before: `L4` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/750.js#L4-L31) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/750.js#L4)

```diff
-   68827: (PP, JP, RP) => {
+   68811: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "harmonicsFunctions",
+       At = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68956: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/750.js` (Changed code · before: `L6` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/750.js#L33) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/750.js#L6)

```diff
-       textureMergerPixelShader: () => SP
+       openpbrVertexShaderWGSL: () => zt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/750.js` (Changed code · before: `L8-L11` → after: `L35-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d6fbfd9cc57b29ea62a6436dfa397bdb7515715afa7a645501da3b585ca42200) · [After (L35-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/750.js#L35-L88) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/750.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "textureMergerPixelShader",
-       sP = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701),
+       Rt = ht(58374),
+       At = ht(58380),
+       bt = ht(68956),
+       Ut = ht(58394),
+       Gt = ht(58420),
+       et = ht(58402),
+       kt = ht(68808),
+       mt = ht(58406),
+       Tt = ht(58409),
+       Ot = ht(58411),
+       rt = ht(58418),
+       ft = ht(58427),
+       Kt = ht(68811);
+     const it = "openpbrNormalMapVertexDeclaration",
+       qt = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/751.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/751.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bcca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/751.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bccaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bcca) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/751.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/751.js#L4)

```diff
-   68835: (PP, JP, RP) => {
+   68926: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "openpbrDielectricReflectance",
+       At = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68934: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/751.js` (Changed code · before: `L6` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bccaR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bcca) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/751.js#L98) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/751.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => SP
+       openpbrPixelShader: () => eh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/751.js` (Changed code · before: `L8-L11` → after: `L100-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bccaR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681c0b3ae0342c7133b4d6448bf8d7bca425c1cd5a1b4613eed6224b28f5bcca) · [After (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/751.js#L100-L285) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/751.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "proceduralVertexShader",
-       sP = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701),
+       Rt = ht(58229),
+       At = ht(58231),
+       bt = ht(58233),
+       Ut = ht(68919),
+       Gt = ht(58221);
+     const et = "openpbrFragmentDeclaration",
+       kt = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
+     Lt.d.IncludesShadersStore[et] || (Lt.d.IncludesShadersStore[et] = kt);
+     const mt = {
+       name: et,
+       shader: kt
+     };
+     var Tt = ht(58053),
+       Ot = ht(58058),
+       rt = ht(68912),
+ ... (170 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/752.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/752.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/752.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/752.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/752.js#L4)

```diff
-   68838: (PP, JP, RP) => {
+   68964: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "openpbrDielectricReflectance",
+       At = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68969: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/752.js` (Changed code · before: `L6` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/752.js#L85) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/752.js#L6)

```diff
-       proceduralVertexShader: () => SP
+       openpbrPixelShaderWGSL: () => Uh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/752.js` (Changed code · before: `L8-L11` → after: `L87-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1cbdfc623438bb2c04116a278ad2f49b228ab849fb0ad9f33f72ee5241c0a1d8) · [After (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/752.js#L87-L266) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/752.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "proceduralVertexShader",
-       sP = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701),
+       Rt = ht(58569),
+       At = ht(58571),
+       bt = ht(58577),
+       Ut = ht(58374),
+       Gt = ht(58380),
+       et = ht(68956),
+       kt = ht(58420),
+       mt = ht(68827),
+       Tt = ht(58581),
+       Ot = ht(58607),
+       rt = ht(68834);
+     const ft = "openpbrFragmentSamplersDeclaration",
+       Kt = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
+     Lt.d.IncludesShadersStoreWGSL[ft] || (Lt.d.IncludesShadersStoreWGSL[ft] = Kt);
+     const it = {
+ ... (164 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/753.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/753.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49)

#### 1. `bundles/preprod.bloxd.io/chunks/js/753.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/753.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/753.js#L4)

```diff
-   68849: (PP, JP, RP) => {
+   69013: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/753.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/753.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/753.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => SP
+       textureMergerPixelShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/753.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470a0988c84710fbe42faf6495cb0d1d88fab4f8b016ee038351fca42f78eb49) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/753.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/753.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "greasedLinePixelShader",
-       sP = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "textureMergerPixelShader",
+       At = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/754.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/754.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedba)

#### 1. `bundles/preprod.bloxd.io/chunks/js/754.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedbaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedba) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/754.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/754.js#L4)

```diff
-   68857: (PP, JP, RP) => {
+   69020: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/754.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedbaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedba) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/754.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/754.js#L6)

```diff
-       greasedLinePixelShader: () => SP
+       textureMergerPixelShader: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/754.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedbaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-618ccdef9fa440dfa84940f107108a37052a7f9d8fe25bbada4fb7daa6eeedba) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/754.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/754.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "greasedLinePixelShader",
-       sP = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "textureMergerPixelShader",
+       At = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/755.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/755.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/755.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/755.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/755.js#L4)

```diff
-   68865: (PP, JP, RP) => {
+   69029: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/755.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/755.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/755.js#L6-L7)

```diff
-       rebuildScenePbrPipelines: () => GP,
-       rebuildSceneRenderables: () => lP
+       proceduralVertexShaderWGSL: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/755.js` (Changed code · before: `L9-L192` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-570f7e49095363b6c44dfe6832969efd1f9de06d6bea461058da14a384f2bb27) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/755.js#L8-L14) · [Before (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/755.js#L9-L192)

```diff
-     var AP = RP(57775),
-       fP = (PP, JP) => PP.order - JP.order,
-       sP = 8,
-       SP = PP => lP(PP);
-     async function GP(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await wP(PP, "pbr", JP)
-     }
-     async function lP(PP) {
-       await wP(PP, void 0, !1)
-     }
-     async function wP(PP, JP, GP) {
-       const lP = PP;
-       if (!lP._built && !GP) return;
-       const wP = lP._lightListVersion ?? 0,
-         IP = lP.surface.engine,
- ... (168 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "proceduralVertexShader",
+       At = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
+     Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (824 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4-L5)

```diff
-   11651: (PP, JP) => {
-     JP.b = 8, JP.h = function(PP, JP, RP, AP) {
+   11935: (tt, pt) => {
+     pt.c = 8, pt.h = function(tt, pt, ht, Lt) {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L25)

```diff
-   11716: (PP, JP, RP) => {
+   12006: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L29-L34` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L29-L33) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L29-L34)

```diff
-       G: () => wP,
-       I: () => jP,
-       d: () => AP,
-       f: () => fP,
-       g: () => pP,
-       k: () => lP,
+       F: () => rt,
+       J: () => et,
+       M: () => Tt,
+       e: () => Lt,
+       i: () => Rt,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L36-L39` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L35-L39) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L36-L39)

```diff
-       p: () => GP,
-       t: () => SP,
-       x: () => sP,
-       z: () => vP
+       n: () => Gt,
+       q: () => it,
+       s: () => Ut,
+       v: () => bt,
+       w: () => At
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L105)

```diff
-   11752: (PP, JP, RP) => {
+   12041: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L108-L112` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L109-L112) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L108-L112)

```diff
-       g: () => sP,
-       i: () => AP,
-       l: () => lP,
-       m: () => GP,
-       q: () => SP
+       d: () => Lt,
+       h: () => Gt,
+       j: () => Ut,
+       m: () => bt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L123)

```diff
-       return `${sP.road} ${PP}`
+       return `${At.road} ${tt}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L127)

```diff
-       return `${sP.line} ${PP}`
+       return `${At.line} ${tt}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L131)

```diff
-       return `${sP.centre} ${PP}`
+       return `${At.centre} ${tt}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L134)

```diff
-   11724: (PP, JP, RP) => {
+   12010: (tt, pt, ht) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L137-L140` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L137-L138) · [Before (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L137-L140)

```diff
-       C: () => gP,
-       E: () => vP,
-       G: () => SP,
-       H: () => ZP,
+       B: () => ot,
+       F: () => qt,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L144-L147` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L141-L144) · [Before (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L144-L147)

```diff
-       P: () => wP,
-       R: () => pP,
-       V: () => xP,
-       X: () => lP,
+       N: () => it,
+       Q: () => Gt,
+       c: () => Rt,
+       d: () => kt,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L149` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L146-L147) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L149)

```diff
-       i: () => IP,
+       g: () => Qt,
+       h: () => ft,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L155-L156) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L155-L156)

```diff
-       y: () => TP,
-       z: () => hP
+       w: () => bt,
+       x: () => It
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L158)

```diff
-     var AP = RP(766);
+     var Lt = ht(723);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L168)

```diff
-       return JP ? `${sP}|meta|rot${PP}${GP}` : 1 === PP ? sP : `${sP}|meta|rot${PP}`
+       return pt ? `${At}|meta|rot${tt}${Ut}` : 1 === tt ? At : `${At}|meta|rot${tt}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L172)

```diff
-       return PP.endsWith(GP) && PP.startsWith(`${sP}|`)
+       return tt.endsWith(Ut) && tt.startsWith(`${At}|`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L216)

```diff
-       return null !== RP ? `${PP}|meta|rot${JP}|${RP}` : 1 === JP ? PP : `${PP}|meta|rot${JP}`
+       return null !== ht ? `${tt}|meta|rot${pt}|${ht}` : 1 === pt ? tt : `${tt}|meta|rot${pt}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L220-L221)

```diff
-       aP = 7 * AP.x,
-       YP = 4 * AP.x
+       Mt = 7 * Lt.A,
+       Ct = 4 * Lt.A
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L223)

```diff
-   11690: (PP, JP, RP) => {
+   11977: (tt, pt, ht) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L225)

```diff
-       e: () => AP
+       d: () => Lt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L234)

```diff
-   11649: (PP, JP, RP) => {
+   11932: (tt, pt, ht) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L236)

```diff
-       c: () => VP,
+       b: () => St,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L238)

```diff
-       f: () => KP,
+       g: () => Nt,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L240-L241` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L240) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L240-L241)

```diff
-       k: () => QP,
-       n: () => bP,
+       l: () => xt,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L243-L244` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L242-L244) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L243-L244)

```diff
-       s: () => FP,
-       v: () => cP
+       q: () => Ht,
+       r: () => Ft,
+       s: () => gt
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L246-L266` → after: `L246-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L246-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L246-L266) · [Before (L246-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L246-L266)

```diff
-     var AP = RP(11651);
-     if (51 == RP.j) var fP = RP(151);
-     var sP = RP(11659),
-       SP = RP(11728),
-       GP = RP(11734),
-       lP = RP(11740),
-       wP = RP(11745),
-       IP = RP(11755),
-       gP = RP(11675),
-       jP = RP(5353),
-       vP = RP(457),
-       yP = RP(6095),
-       zP = RP(11693),
-       pP = RP(762),
-       xP = RP(3580),
-       LP = RP(11667),
- ... (5 more removed lines; see GitHub link above)
+     var Lt = ht(11935);
+     if (51 == ht.j) var Rt = ht(131);
+     var At = ht(11943),
+       bt = ht(12013),
+       Ut = ht(12020),
+       Gt = ht(12029),
+       et = ht(12034),
+       kt = ht(12045),
+       mt = ht(11967),
+       Tt = ht(5576),
+       Ot = ht(432),
+       rt = ht(6360),
+       ft = ht(11984),
+       Kt = ht(716),
+       it = ht(3655),
+       qt = ht(11959),
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L286)

```diff
-       Xy: [14, 8, 11],
+       vr: [14, 8, 11],
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L289)

```diff
-         tool: [...vP.Me],
+         tool: [...Ot.Ke],
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L319)

```diff
-       iP = [(0, LP.pc)("Maple Stairs", {
+       jt = [(0, qt.mc)("Maple Stairs", {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L326)

```diff
-       }), (0, LP.pc)("Pine Stairs", {
+       }), (0, qt.mc)("Pine Stairs", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L333)

```diff
-       }), (0, LP.pc)("Plum Stairs", {
+       }), (0, qt.mc)("Plum Stairs", {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L340)

```diff
-       }), (0, LP.pc)("Cedar Stairs", {
+       }), (0, qt.mc)("Cedar Stairs", {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L347)

```diff
-       }), (0, LP.pc)("Aspen Stairs", {
+       }), (0, qt.mc)("Aspen Stairs", {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L354)

```diff
-       }), (0, LP.pc)("Jungle Stairs", {
+       }), (0, qt.mc)("Jungle Stairs", {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L361)

```diff
-       }), (0, LP.pc)("Palm Stairs", {
+       }), (0, qt.mc)("Palm Stairs", {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L368)

```diff
-       }), (0, LP.pc)("Pear Stairs", {
+       }), (0, qt.mc)("Pear Stairs", {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L375)

```diff
-       }), (0, LP.pc)("Cherry Stairs", {
+       }), (0, qt.mc)("Cherry Stairs", {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L382)

```diff
-       }), (0, LP.pc)("Spectral Stairs", {
+       }), (0, qt.mc)("Spectral Stairs", {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L389)

```diff
-       }), (0, LP.pc)("Mango Stairs", {
+       }), (0, qt.mc)("Mango Stairs", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L396)

```diff
-       }), (0, LP.pc)("Messy Stone Stairs", {
+       }), (0, qt.mc)("Messy Stone Stairs", {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L403)

```diff
-       }), (0, LP.pc)("Stone Stairs", {
+       }), (0, qt.mc)("Stone Stairs", {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L410)

```diff
-       }), (0, LP.pc)("Smooth Stone Stairs", {
+       }), (0, qt.mc)("Smooth Stone Stairs", {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L417)

```diff
-       }), (0, LP.pc)("Engraved Stone Stairs", {
+       }), (0, qt.mc)("Engraved Stone Stairs", {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L424)

```diff
-       }), (0, LP.pc)("Stone Bricks Stairs", {
+       }), (0, qt.mc)("Stone Bricks Stairs", {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L431)

```diff
-       }), (0, LP.pc)("Mossy Stone Stairs", {
+       }), (0, qt.mc)("Mossy Stone Stairs", {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L438)

```diff
-       }), (0, LP.pc)("Mossy Stone Bricks Stairs", {
+       }), (0, qt.mc)("Mossy Stone Bricks Stairs", {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L445)

```diff
-       }), (0, LP.pc)("Andesite Stairs", {
+       }), (0, qt.mc)("Andesite Stairs", {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L452)

```diff
-       }), (0, LP.pc)("Smooth Andesite Stairs", {
+       }), (0, qt.mc)("Smooth Andesite Stairs", {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L459)

```diff
-       }), (0, LP.pc)("Engraved Andesite Stairs", {
+       }), (0, qt.mc)("Engraved Andesite Stairs", {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L466)

```diff
-       }), (0, LP.pc)("Andesite Bricks Stairs", {
+       }), (0, qt.mc)("Andesite Bricks Stairs", {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L473)

```diff
-       }), (0, LP.pc)("Diorite Stairs", {
+       }), (0, qt.mc)("Diorite Stairs", {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L480)

```diff
-       }), (0, LP.pc)("Smooth Diorite Stairs", {
+       }), (0, qt.mc)("Smooth Diorite Stairs", {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L487)

```diff
-       }), (0, LP.pc)("Engraved Diorite Stairs", {
+       }), (0, qt.mc)("Engraved Diorite Stairs", {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L494)

```diff
-       }), (0, LP.pc)("Diorite Bricks Stairs", {
+       }), (0, qt.mc)("Diorite Bricks Stairs", {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L501)

```diff
-       }), (0, LP.pc)("Granite Stairs", {
+       }), (0, qt.mc)("Granite Stairs", {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L508)

```diff
-       }), (0, LP.pc)("Smooth Granite Stairs", {
+       }), (0, qt.mc)("Smooth Granite Stairs", {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L515)

```diff
-       }), (0, LP.pc)("Engraved Granite Stairs", {
+       }), (0, qt.mc)("Engraved Granite Stairs", {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L522)

```diff
-       }), (0, LP.pc)("Granite Bricks Stairs", {
+       }), (0, qt.mc)("Granite Bricks Stairs", {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L529)

```diff
-       }), (0, LP.pc)("Sandstone Stairs", {
+       }), (0, qt.mc)("Sandstone Stairs", {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L536)

```diff
-       }), (0, LP.pc)("Smooth Sandstone Stairs", {
+       }), (0, qt.mc)("Smooth Sandstone Stairs", {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L543)

```diff
-       }), (0, LP.pc)("Engraved Sandstone Stairs", {
+       }), (0, qt.mc)("Engraved Sandstone Stairs", {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L550)

```diff
-       }), (0, LP.pc)("Marked Sandstone Stairs", {
+       }), (0, qt.mc)("Marked Sandstone Stairs", {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L557)

```diff
-       }), (0, LP.pc)("Sandstone Bricks Stairs", {
+       }), (0, qt.mc)("Sandstone Bricks Stairs", {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L564)

```diff
-       }), (0, LP.pc)("Red Sandstone Stairs", {
+       }), (0, qt.mc)("Red Sandstone Stairs", {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L571)

```diff
-       }), (0, LP.pc)("Smooth Red Sandstone Stairs", {
+       }), (0, qt.mc)("Smooth Red Sandstone Stairs", {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L578)

```diff
-       }), (0, LP.pc)("Engraved Red Sandstone Stairs", {
+       }), (0, qt.mc)("Engraved Red Sandstone Stairs", {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L585)

```diff
-       }), (0, LP.pc)("Marked Red Sandstone Stairs", {
+       }), (0, qt.mc)("Marked Red Sandstone Stairs", {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L592)

```diff
-       }), (0, LP.pc)("Red Sandstone Bricks Stairs", {
+       }), (0, qt.mc)("Red Sandstone Bricks Stairs", {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L599)

```diff
-       }), (0, LP.pc)("Bricks Stairs", {
+       }), (0, qt.mc)("Bricks Stairs", {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L606)

```diff
-       }), (0, LP.pc)("Ice Bricks Stairs", {
+       }), (0, qt.mc)("Ice Bricks Stairs", {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L615)

```diff
-       }), ...(0, LP.q)("Concrete", (PP => ({
+       }), ...(0, qt.w)("Concrete", (tt => ({
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L617)

```diff
-           translationKey: `item:${(0,vP.Xe)(PP)}ConcreteStairs`
+           translationKey: `item:${(0,Ot.Ue)(tt)}ConcreteStairs`
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L620)

```diff
-         textureInfo: `${(0,vP._e)(PP)}_concrete`,
+         textureInfo: `${(0,Ot.We)(tt)}_concrete`,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L622)

```diff
-       }))), ...(0, LP.q)("Chalk", (PP => {
+       }))), ...(0, qt.w)("Chalk", (tt => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L624)

```diff
-           colour: `$t(colour:${(0,vP._e)(PP)})`
+           colour: `$t(colour:${(0,Ot.We)(tt)})`
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L636)

```diff
-           textureInfo: `chalk_${(0,vP._e)(PP)}`,
+           textureInfo: `chalk_${(0,Ot.We)(tt)}`,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L639)

```diff
-       })), ...(0, LP.q)("Chalk Bricks", (PP => {
+       })), ...(0, qt.w)("Chalk Bricks", (tt => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L641)

```diff
-           colour: `$t(colour:${(0,vP._e)(PP)})`
+           colour: `$t(colour:${(0,Ot.We)(tt)})`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L653)

```diff
-           textureInfo: `chalk_bricks_${(0,vP._e)(PP)}`,
+           textureInfo: `chalk_bricks_${(0,Ot.We)(tt)}`,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1239)

```diff
-             "Golem Pickaxe": yP.s
+             "Golem Pickaxe": rt.t
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1259)

```diff
-             "Golem Pickaxe": yP.s
+             "Golem Pickaxe": rt.t
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1277)

```diff
-             "Golem Pickaxe": yP.s
+             "Golem Pickaxe": rt.t
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1281)

```diff
-           Xy: [4, 4, 0]
+           vr: [4, 4, 0]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1291` → after: `L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1291) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1291)

```diff
-           Xy: [0, 0, 2]
+           vr: [0, 0, 2]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1301` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1301) · [Before (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1301)

```diff
-           Xy: [1, 3, 1]
+           vr: [1, 3, 1]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1317)

```diff
-             "Golem Pickaxe": yP.s
+             "Golem Pickaxe": rt.t
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1323)

```diff
-           Xy: [2, 5, 5]
+           vr: [2, 5, 5]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1857` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1857) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1857)

```diff
-           Xy: [14, 10, 4]
+           vr: [14, 10, 4]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1883` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1883) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1883)

```diff
-           Xy: [14, 14, 14]
+           vr: [14, 14, 14]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L1894-L1895` → after: `L1894-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L1894-L1895) · [Before (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L1894-L1895)

```diff
-           textureInfo: (0, lP.p)(),
-           Tv: !0,
+           textureInfo: (0, Gt.w)(),
+           sO: !0,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2035)

```diff
-           Xy: [5, 14, 14]
+           vr: [5, 14, 14]
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2048)

```diff
-           Xy: [15, 15, 13]
+           vr: [15, 15, 13]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2262` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2262) · [Before (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2262)

```diff
-         ...(0, LP.Ob)("Furnace", {
+         ...(0, qt.Jb)("Furnace", {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2272` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2272) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2272)

```diff
-           Xy: [8, 5, 2],
+           vr: [8, 5, 2],
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2275` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2275) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2275)

```diff
-         ...(0, LP.Ob)("Workbench", {
+         ...(0, qt.Jb)("Workbench", {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2497)

```diff
-         ...(0, LP.Rb)("Chest", {
+         ...(0, qt.Mb)("Chest", {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2561` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2561) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2561)

```diff
-         ...(0, LP.Ob)("Maple Ladder", {
+         ...(0, qt.Jb)("Maple Ladder", {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2574) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2574)

```diff
-         ...(0, LP.Ob)("Vines", {
+         ...(0, qt.Jb)("Vines", {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L2595) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L2595)

```diff
-         ...(0, LP.Ob)("Iron Ladder", {
+         ...(0, qt.Jb)("Iron Ladder", {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3398` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3398) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3398)

```diff
-         ...(0, LP.Ob)("White Bed", {
+         ...(0, qt.Jb)("White Bed", {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3411` → after: `L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3411) · [Before (L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3411)

```diff
-         ...(0, LP.Ob)("_White Bed Head", {
+         ...(0, qt.Jb)("_White Bed Head", {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3422` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3422) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3422)

```diff
-         ...(0, LP.Ob)("Orange Bed", {
+         ...(0, qt.Jb)("Orange Bed", {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3435) · [Before (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3435)

```diff
-         ...(0, LP.Ob)("_Orange Bed Head", {
+         ...(0, qt.Jb)("_Orange Bed Head", {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3446` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3446) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3446)

```diff
-         ...(0, LP.Ob)("Magenta Bed", {
+         ...(0, qt.Jb)("Magenta Bed", {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3459` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3459) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3459)

```diff
-         ...(0, LP.Ob)("_Magenta Bed Head", {
+         ...(0, qt.Jb)("_Magenta Bed Head", {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3470` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3470) · [Before (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3470)

```diff
-         ...(0, LP.Ob)("Light Blue Bed", {
+         ...(0, qt.Jb)("Light Blue Bed", {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3483` → after: `L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3483) · [Before (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3483)

```diff
-         ...(0, LP.Ob)("_Light Blue Bed Head", {
+         ...(0, qt.Jb)("_Light Blue Bed Head", {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3494` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3494) · [Before (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3494)

```diff
-         ...(0, LP.Ob)("Yellow Bed", {
+         ...(0, qt.Jb)("Yellow Bed", {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3507` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3507) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3507)

```diff
-         ...(0, LP.Ob)("_Yellow Bed Head", {
+         ...(0, qt.Jb)("_Yellow Bed Head", {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3518) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3518)

```diff
-         ...(0, LP.Ob)("Lime Bed", {
+         ...(0, qt.Jb)("Lime Bed", {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3531` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3531) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3531)

```diff
-         ...(0, LP.Ob)("_Lime Bed Head", {
+         ...(0, qt.Jb)("_Lime Bed Head", {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3542) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3542)

```diff
-         ...(0, LP.Ob)("Pink Bed", {
+         ...(0, qt.Jb)("Pink Bed", {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3555)

```diff
-         ...(0, LP.Ob)("_Pink Bed Head", {
+         ...(0, qt.Jb)("_Pink Bed Head", {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3566` → after: `L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3566) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3566)

```diff
-         ...(0, LP.Ob)("Gray Bed", {
+         ...(0, qt.Jb)("Gray Bed", {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3579` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3579) · [Before (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3579)

```diff
-         ...(0, LP.Ob)("_Gray Bed Head", {
+         ...(0, qt.Jb)("_Gray Bed Head", {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3590` → after: `L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3590) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3590)

```diff
-         ...(0, LP.Ob)("Light Gray Bed", {
+         ...(0, qt.Jb)("Light Gray Bed", {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3603` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3603) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3603)

```diff
-         ...(0, LP.Ob)("_Light Gray Bed Head", {
+         ...(0, qt.Jb)("_Light Gray Bed Head", {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3614)

```diff
-         ...(0, LP.Ob)("Cyan Bed", {
+         ...(0, qt.Jb)("Cyan Bed", {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3627` → after: `L3627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3627) · [Before (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3627)

```diff
-         ...(0, LP.Ob)("_Cyan Bed Head", {
+         ...(0, qt.Jb)("_Cyan Bed Head", {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3638` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3638) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3638)

```diff
-         ...(0, LP.Ob)("Purple Bed", {
+         ...(0, qt.Jb)("Purple Bed", {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3651` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3651) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3651)

```diff
-         ...(0, LP.Ob)("_Purple Bed Head", {
+         ...(0, qt.Jb)("_Purple Bed Head", {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3662` → after: `L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3662) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3662)

```diff
-         ...(0, LP.Ob)("Blue Bed", {
+         ...(0, qt.Jb)("Blue Bed", {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3675` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3675) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3675)

```diff
-         ...(0, LP.Ob)("_Blue Bed Head", {
+         ...(0, qt.Jb)("_Blue Bed Head", {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3686)

```diff
-         ...(0, LP.Ob)("Brown Bed", {
+         ...(0, qt.Jb)("Brown Bed", {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3699) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3699)

```diff
-         ...(0, LP.Ob)("_Brown Bed Head", {
+         ...(0, qt.Jb)("_Brown Bed Head", {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3710` → after: `L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3710) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3710)

```diff
-         ...(0, LP.Ob)("Green Bed", {
+         ...(0, qt.Jb)("Green Bed", {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3723` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3723) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3723)

```diff
-         ...(0, LP.Ob)("_Green Bed Head", {
+         ...(0, qt.Jb)("_Green Bed Head", {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3734) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3734)

```diff
-         ...(0, LP.Ob)("Red Bed", {
+         ...(0, qt.Jb)("Red Bed", {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3747` → after: `L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3747) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3747)

```diff
-         ...(0, LP.Ob)("_Red Bed Head", {
+         ...(0, qt.Jb)("_Red Bed Head", {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3758) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3758)

```diff
-         ...(0, LP.Ob)("Black Bed", {
+         ...(0, qt.Jb)("Black Bed", {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3771` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3771) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3771)

```diff
-         ...(0, LP.Ob)("_Black Bed Head", {
+         ...(0, qt.Jb)("_Black Bed Head", {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3805` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3805) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3805)

```diff
-             "Golem Pickaxe": yP.s
+             "Golem Pickaxe": rt.t
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3811` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3811) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3811)

```diff
-           Xy: [6, 6, 6]
+           vr: [6, 6, 6]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3813` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3813) · [Before (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3813)

```diff
-         ...(0, LP.Rb)("Moonstone Chest", {
+         ...(0, qt.Mb)("Moonstone Chest", {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3845` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L3845) · [Before (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L3845)

```diff
-           Xy: [9, 3, 1]
+           vr: [9, 3, 1]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4926` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4926) · [Before (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4926)

```diff
-         ...(0, LP.Ub)("Fallen Maple Leaves", {
+         ...(0, qt.Nb)("Fallen Maple Leaves", {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4938` → after: `L4938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4938) · [Before (L4938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4938)

```diff
-         ...(0, LP.Ub)("Maple Slab", {
+         ...(0, qt.Nb)("Maple Slab", {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4950)

```diff
-         ...(0, LP.Ub)("Pine Slab", {
+         ...(0, qt.Nb)("Pine Slab", {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4962` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4962) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4962)

```diff
-         ...(0, LP.Ub)("Plum Slab", {
+         ...(0, qt.Nb)("Plum Slab", {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4974` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4974) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4974)

```diff
-         ...(0, LP.Ub)("Cedar Slab", {
+         ...(0, qt.Nb)("Cedar Slab", {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4986` → after: `L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4986) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4986)

```diff
-         ...(0, LP.Ub)("Aspen Slab", {
+         ...(0, qt.Nb)("Aspen Slab", {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4998` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L4998) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L4998)

```diff
-         ...(0, LP.Ub)("Jungle Slab", {
+         ...(0, qt.Nb)("Jungle Slab", {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5010)

```diff
-         ...(0, LP.Ub)("Palm Slab", {
+         ...(0, qt.Nb)("Palm Slab", {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5022` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5022) · [Before (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5022)

```diff
-         ...(0, LP.Ub)("Dirt Slab", {
+         ...(0, qt.Nb)("Dirt Slab", {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5034)

```diff
-         ...(0, LP.Ub)("Grass Slab", {
+         ...(0, qt.Nb)("Grass Slab", {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5046)

```diff
-         ...(0, LP.Ub)("Messy Stone Slab", {
+         ...(0, qt.Nb)("Messy Stone Slab", {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5058` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5058) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5058)

```diff
-         ...(0, LP.Ub)("Stone Slab", {
+         ...(0, qt.Nb)("Stone Slab", {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5070) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5070)

```diff
-         ...(0, LP.Ub)("Smooth Stone Slab", {
+         ...(0, qt.Nb)("Smooth Stone Slab", {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5082) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5082)

```diff
-         ...(0, LP.Ub)("Engraved Stone Slab", {
+         ...(0, qt.Nb)("Engraved Stone Slab", {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5094` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5094) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5094)

```diff
-         ...(0, LP.Ub)("Stone Bricks Slab", {
+         ...(0, qt.Nb)("Stone Bricks Slab", {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5106` → after: `L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5106) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5106)

```diff
-         ...(0, LP.Ub)("Mossy Stone Slab", {
+         ...(0, qt.Nb)("Mossy Stone Slab", {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5118` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5118) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5118)

```diff
-         ...(0, LP.Ub)("Mossy Stone Bricks Slab", {
+         ...(0, qt.Nb)("Mossy Stone Bricks Slab", {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5130)

```diff
-         ...(0, LP.Ub)("Andesite Slab", {
+         ...(0, qt.Nb)("Andesite Slab", {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5142)

```diff
-         ...(0, LP.Ub)("Smooth Andesite Slab", {
+         ...(0, qt.Nb)("Smooth Andesite Slab", {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5154)

```diff
-         ...(0, LP.Ub)("Engraved Andesite Slab", {
+         ...(0, qt.Nb)("Engraved Andesite Slab", {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5166)

```diff
-         ...(0, LP.Ub)("Andesite Bricks Slab", {
+         ...(0, qt.Nb)("Andesite Bricks Slab", {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5178` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5178) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5178)

```diff
-         ...(0, LP.Ub)("Diorite Slab", {
+         ...(0, qt.Nb)("Diorite Slab", {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5190)

```diff
-         ...(0, LP.Ub)("Smooth Diorite Slab", {
+         ...(0, qt.Nb)("Smooth Diorite Slab", {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5202)

```diff
-         ...(0, LP.Ub)("Engraved Diorite Slab", {
+         ...(0, qt.Nb)("Engraved Diorite Slab", {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5214)

```diff
-         ...(0, LP.Ub)("Diorite Bricks Slab", {
+         ...(0, qt.Nb)("Diorite Bricks Slab", {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5226)

```diff
-         ...(0, LP.Ub)("Granite Slab", {
+         ...(0, qt.Nb)("Granite Slab", {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5238)

```diff
-         ...(0, LP.Ub)("Smooth Granite Slab", {
+         ...(0, qt.Nb)("Smooth Granite Slab", {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5250)

```diff
-         ...(0, LP.Ub)("Engraved Granite Slab", {
+         ...(0, qt.Nb)("Engraved Granite Slab", {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5262) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5262)

```diff
-         ...(0, LP.Ub)("Granite Bricks Slab", {
+         ...(0, qt.Nb)("Granite Bricks Slab", {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5274` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5274) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5274)

```diff
-         ...(0, LP.Ub)("Sandstone Slab", {
+         ...(0, qt.Nb)("Sandstone Slab", {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5286` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5286) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5286)

```diff
-         ...(0, LP.Ub)("Smooth Sandstone Slab", {
+         ...(0, qt.Nb)("Smooth Sandstone Slab", {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5297` → after: `L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5297) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5297)

```diff
-         ...(0, LP.Ub)("Engraved Sandstone Slab", {
+         ...(0, qt.Nb)("Engraved Sandstone Slab", {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5309` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5309) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5309)

```diff
-         ...(0, LP.Ub)("Marked Sandstone Slab", {
+         ...(0, qt.Nb)("Marked Sandstone Slab", {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5321` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5321) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5321)

```diff
-         ...(0, LP.Ub)("Sandstone Bricks Slab", {
+         ...(0, qt.Nb)("Sandstone Bricks Slab", {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5333)

```diff
-         ...(0, LP.Ub)("Red Sandstone Slab", {
+         ...(0, qt.Nb)("Red Sandstone Slab", {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5345)

```diff
-         ...(0, LP.Ub)("Smooth Red Sandstone Slab", {
+         ...(0, qt.Nb)("Smooth Red Sandstone Slab", {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5356` → after: `L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5356) · [Before (L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5356)

```diff
-         ...(0, LP.Ub)("Engraved Red Sandstone Slab", {
+         ...(0, qt.Nb)("Engraved Red Sandstone Slab", {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5368` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5368) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5368)

```diff
-         ...(0, LP.Ub)("Marked Red Sandstone Slab", {
+         ...(0, qt.Nb)("Marked Red Sandstone Slab", {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5380` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5380) · [Before (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5380)

```diff
-         ...(0, LP.Ub)("Red Sandstone Bricks Slab", {
+         ...(0, qt.Nb)("Red Sandstone Bricks Slab", {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5392)

```diff
-         ...(0, LP.Ub)("Bricks Slab", {
+         ...(0, qt.Nb)("Bricks Slab", {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5404` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5404) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5404)

```diff
-         ...(0, LP.Ub)("Ice Bricks Slab", {
+         ...(0, qt.Nb)("Ice Bricks Slab", {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5667)

```diff
-         ...(0, LP.Ub)("Pear Slab", {
+         ...(0, qt.Nb)("Pear Slab", {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5736)

```diff
-         ...(0, LP.Ob)("Board", {
+         ...(0, qt.Jb)("Board", {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5844` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5844) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5844)

```diff
-         ...(0, LP.Ob)("Attached Watermelon Stem", {
+         ...(0, qt.Jb)("Attached Watermelon Stem", {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5888` → after: `L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5888) · [Before (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5888)

```diff
-         ...(0, LP.Ob)("Attached Pumpkin Stem", {
+         ...(0, qt.Jb)("Attached Pumpkin Stem", {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5919` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5919) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5919)

```diff
-         ...(0, LP.Rb)("Carved Pumpkin", {
+         ...(0, qt.Mb)("Carved Pumpkin", {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5928)

```diff
-         ...(0, LP.Rb)("Jack o'Lantern", {
+         ...(0, qt.Mb)("Jack o'Lantern", {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5936` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5936) · [Before (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5936)

```diff
-           Xy: [14, 10, 4]
+           vr: [14, 10, 4]
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5960` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L5960) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L5960)

```diff
-         ...(0, LP.Ob)("Attached Melon Stem", {
+         ...(0, qt.Jb)("Attached Melon Stem", {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6208` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6208) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6208)

```diff
-         ...(0, LP.Ob)("Potion Table", {
+         ...(0, qt.Jb)("Potion Table", {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6225` → after: `L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6225) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6225)

```diff
-         ...(0, LP.Ob)("Pine Ladder", {
+         ...(0, qt.Jb)("Pine Ladder", {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6241` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6241) · [Before (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6241)

```diff
-         ...(0, LP.Ob)("Plum Ladder", {
+         ...(0, qt.Jb)("Plum Ladder", {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6257` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6257) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6257)

```diff
-         ...(0, LP.Ob)("Cedar Ladder", {
+         ...(0, qt.Jb)("Cedar Ladder", {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6272` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6272) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6272)

```diff
-         ...(0, LP.Ob)("Aspen Ladder", {
+         ...(0, qt.Jb)("Aspen Ladder", {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6287` → after: `L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6287) · [Before (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6287)

```diff
-         ...(0, LP.Ob)("Jungle Ladder", {
+         ...(0, qt.Jb)("Jungle Ladder", {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6303` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6303) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6303)

```diff
-         ...(0, LP.Ob)("Palm Ladder", {
+         ...(0, qt.Jb)("Palm Ladder", {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6318` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6318) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6318)

```diff
-         ...(0, LP.Ob)("Pear Ladder", {
+         ...(0, qt.Jb)("Pear Ladder", {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6342` → after: `L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6342) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6342)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6359` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6359) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6359)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6376` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6376) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6376)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6393)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6410)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6427)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6444` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6444) · [Before (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6444)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6461` → after: `L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6461) · [Before (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6461)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6478` → after: `L6478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6478) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6478)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6495` → after: `L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6495) · [Before (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6495)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6512)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6529` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6529) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6529)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6546` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6546) · [Before (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6546)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6563) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6563)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6580` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6580) · [Before (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6580)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6597` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6597) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6597)

```diff
-           Tp: YP,
+           jK: Ct,
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6605` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6605) · [Before (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6605)

```diff
-         ...(0, LP.A)("Bookshelf", {
+         ...(0, qt.G)("Bookshelf", {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6616` → after: `L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6616) · [Before (L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6616)

```diff
-         ...(0, LP.gb)("Mailbox", {
+         ...(0, qt.pb)("Mailbox", {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6876) · [Before (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6876)

```diff
-         ...(0, LP.Q)(),
+         ...(0, qt.T)(),
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6924` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L6924) · [Before (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L6924)

```diff
-         ...(0, LP.Ub)("Fallen Cherry Leaves", {
+         ...(0, qt.Nb)("Fallen Cherry Leaves", {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7089` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7089) · [Before (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7089)

```diff
-         ...(0, LP.Ub)("Cherry Slab", {
+         ...(0, qt.Nb)("Cherry Slab", {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7101` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7101) · [Before (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7101)

```diff
-         ...(0, LP.Ob)("Cherry Ladder", {
+         ...(0, qt.Jb)("Cherry Ladder", {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7330)

```diff
-         ...(0, LP.Rb)("Loot Chest", {
+         ...(0, qt.Mb)("Loot Chest", {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7364-L7365` → after: `L7364-L7365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7364-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7364-L7365) · [Before (L7364-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7364-L7365)

```diff
-         ...(0, LP.G)((PP => `${PP} Paintball Explosive`), {
-           textureInfo: PP => [`explosive_paint_${(0,vP._e)(PP)}_side`, `explosive_paint_${(0,vP._e)(PP)}_top`],
+         ...(0, qt.L)((tt => `${tt} Paintball Explosive`), {
+           textureInfo: tt => [`explosive_paint_${(0,Ot.We)(tt)}_side`, `explosive_paint_${(0,Ot.We)(tt)}_top`],
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7370-L7371` → after: `L7370-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7370-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7370-L7371) · [Before (L7370-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7370-L7371)

```diff
-         ...(0, LP.G)((PP => `${PP} Quick Paintball Explosive`), {
-           textureInfo: PP => `explosive_paint_quick_${(0,vP._e)(PP)}`,
+         ...(0, qt.L)((tt => `${tt} Quick Paintball Explosive`), {
+           textureInfo: tt => `explosive_paint_quick_${(0,Ot.We)(tt)}`,
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7375-L7376` → after: `L7375-L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7375-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7375-L7376) · [Before (L7375-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7375-L7376)

```diff
-         ...(0, LP.G)((PP => `${PP} Seeking Paintball Explosive`), {
-           textureInfo: PP => `explosive_paint_seeking_${(0,vP._e)(PP)}`,
+         ...(0, qt.L)((tt => `${tt} Seeking Paintball Explosive`), {
+           textureInfo: tt => `explosive_paint_seeking_${(0,Ot.We)(tt)}`,
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7380-L7381` → after: `L7380-L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7380-L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7380-L7381) · [Before (L7380-L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7380-L7381)

```diff
-         ...(0, LP.G)((PP => `${PP} Sticky Paintball Explosive`), {
-           textureInfo: PP => `explosive_paint_sticky_${(0,vP._e)(PP)}`,
+         ...(0, qt.L)((tt => `${tt} Sticky Paintball Explosive`), {
+           textureInfo: tt => `explosive_paint_sticky_${(0,Ot.We)(tt)}`,
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7385` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7385) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7385)

```diff
-         ...(0, LP.Ob)("White Strongbed", {
+         ...(0, qt.Jb)("White Strongbed", {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7398` → after: `L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7398) · [Before (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7398)

```diff
-         ...(0, LP.Ob)("_White Strongbed Head", {
+         ...(0, qt.Jb)("_White Strongbed Head", {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7409` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7409) · [Before (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7409)

```diff
-         ...(0, LP.Ob)("Orange Strongbed", {
+         ...(0, qt.Jb)("Orange Strongbed", {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7422` → after: `L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7422) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7422)

```diff
-         ...(0, LP.Ob)("_Orange Strongbed Head", {
+         ...(0, qt.Jb)("_Orange Strongbed Head", {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7433` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7433) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7433)

```diff
-         ...(0, LP.Ob)("Magenta Strongbed", {
+         ...(0, qt.Jb)("Magenta Strongbed", {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7446` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7446) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7446)

```diff
-         ...(0, LP.Ob)("_Magenta Strongbed Head", {
+         ...(0, qt.Jb)("_Magenta Strongbed Head", {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7457` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7457) · [Before (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7457)

```diff
-         ...(0, LP.Ob)("Light Blue Strongbed", {
+         ...(0, qt.Jb)("Light Blue Strongbed", {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7470` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7470) · [Before (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7470)

```diff
-         ...(0, LP.Ob)("_Light Blue Strongbed Head", {
+         ...(0, qt.Jb)("_Light Blue Strongbed Head", {
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7481` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7481) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7481)

```diff
-         ...(0, LP.Ob)("Yellow Strongbed", {
+         ...(0, qt.Jb)("Yellow Strongbed", {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7494` → after: `L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7494) · [Before (L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7494)

```diff
-         ...(0, LP.Ob)("_Yellow Strongbed Head", {
+         ...(0, qt.Jb)("_Yellow Strongbed Head", {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7505` → after: `L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7505) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7505)

```diff
-         ...(0, LP.Ob)("Lime Strongbed", {
+         ...(0, qt.Jb)("Lime Strongbed", {
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7518` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7518) · [Before (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7518)

```diff
-         ...(0, LP.Ob)("_Lime Strongbed Head", {
+         ...(0, qt.Jb)("_Lime Strongbed Head", {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7529` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7529) · [Before (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7529)

```diff
-         ...(0, LP.Ob)("Pink Strongbed", {
+         ...(0, qt.Jb)("Pink Strongbed", {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7542` → after: `L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7542) · [Before (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7542)

```diff
-         ...(0, LP.Ob)("_Pink Strongbed Head", {
+         ...(0, qt.Jb)("_Pink Strongbed Head", {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7553` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7553) · [Before (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7553)

```diff
-         ...(0, LP.Ob)("Gray Strongbed", {
+         ...(0, qt.Jb)("Gray Strongbed", {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7566` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7566) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7566)

```diff
-         ...(0, LP.Ob)("_Gray Strongbed Head", {
+         ...(0, qt.Jb)("_Gray Strongbed Head", {
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7577` → after: `L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7577) · [Before (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7577)

```diff
-         ...(0, LP.Ob)("Light Gray Strongbed", {
+         ...(0, qt.Jb)("Light Gray Strongbed", {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7590` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7590) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7590)

```diff
-         ...(0, LP.Ob)("_Light Gray Strongbed Head", {
+         ...(0, qt.Jb)("_Light Gray Strongbed Head", {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7601` → after: `L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7601) · [Before (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7601)

```diff
-         ...(0, LP.Ob)("Cyan Strongbed", {
+         ...(0, qt.Jb)("Cyan Strongbed", {
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7614` → after: `L7614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7614) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7614)

```diff
-         ...(0, LP.Ob)("_Cyan Strongbed Head", {
+         ...(0, qt.Jb)("_Cyan Strongbed Head", {
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7625) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7625)

```diff
-         ...(0, LP.Ob)("Purple Strongbed", {
+         ...(0, qt.Jb)("Purple Strongbed", {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7638` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7638) · [Before (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7638)

```diff
-         ...(0, LP.Ob)("_Purple Strongbed Head", {
+         ...(0, qt.Jb)("_Purple Strongbed Head", {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7649` → after: `L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7649) · [Before (L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7649)

```diff
-         ...(0, LP.Ob)("Blue Strongbed", {
+         ...(0, qt.Jb)("Blue Strongbed", {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7662` → after: `L7662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7662) · [Before (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7662)

```diff
-         ...(0, LP.Ob)("_Blue Strongbed Head", {
+         ...(0, qt.Jb)("_Blue Strongbed Head", {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7673` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7673) · [Before (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7673)

```diff
-         ...(0, LP.Ob)("Brown Strongbed", {
+         ...(0, qt.Jb)("Brown Strongbed", {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7686` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7686) · [Before (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7686)

```diff
-         ...(0, LP.Ob)("_Brown Strongbed Head", {
+         ...(0, qt.Jb)("_Brown Strongbed Head", {
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7697` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7697) · [Before (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7697)

```diff
-         ...(0, LP.Ob)("Green Strongbed", {
+         ...(0, qt.Jb)("Green Strongbed", {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7710) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7710)

```diff
-         ...(0, LP.Ob)("_Green Strongbed Head", {
+         ...(0, qt.Jb)("_Green Strongbed Head", {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7721) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7721)

```diff
-         ...(0, LP.Ob)("Red Strongbed", {
+         ...(0, qt.Jb)("Red Strongbed", {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7734` → after: `L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7734) · [Before (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7734)

```diff
-         ...(0, LP.Ob)("_Red Strongbed Head", {
+         ...(0, qt.Jb)("_Red Strongbed Head", {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7745) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7745)

```diff
-         ...(0, LP.Ob)("Black Strongbed", {
+         ...(0, qt.Jb)("Black Strongbed", {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7758` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/94.js#L7758) · [Before (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/94.js#L7758)

```diff
-         ...(0, LP.Ob)("_Black Strongbed Head", {
+         ...(0, qt.Jb)("_Black Strongbed Head", {
```
