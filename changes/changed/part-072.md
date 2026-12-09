# Changed — Bundle Modifications Report (Part 072 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `72 / 127` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/673.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/673.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470)

#### 3. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L19` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L8-L9) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L8-L19)

```diff
-     var le = je(40942),
-       Me = je(40916),
-       ae = je(44912),
-       Re = je(44564),
-       ne = je(44362),
-       Ye = je(42668),
-       re = je(44550),
-       oe = je(44575),
-       Ke = je(40924),
-       ie = je(44319),
-       Ae = je(44532),
-       we = je(44623);
+     var Lt = ht(44818),
+       Rt = ht(57934);
```

#### 4. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L21-L155` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L11-L18) · [Before (L21-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L21-L155)

```diff
-       get renderList() {
-         return this._renderList
-       }
-       set renderList(ee) {
-         this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, Ke.g)(ee, this._renderListHasChanged)), this._renderList = ee)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(ee) {
-         ee !== this._disableImageProcessing && (this._disableImageProcessing = ee, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(ee) {
- ... (119 more removed lines; see GitHub link above)
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(tt, pt, ht, At) {
+         const bt = pt.Vr();
+         let Ut, Gt = !1,
+           et = 1e3;
+         if (Array.isArray(tt))
```

#### 5. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L158-L681` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L21-L32) · [Before (L158-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L158-L681)

```diff
-             this.renderListPredicate(je) && this.renderList.push(je)
-           }
-         }
-         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
-       }
-       initRender(ee, Qe) {
-         const je = this.activeCamera ?? this._scene.activeCamera;
-         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
-       }
-       finishRender() {
-         const ee = this._scene;
-         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ee.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ee._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
-       }
-       render() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (508 more removed lines; see GitHub link above)
+             Ut = Rt.DDSTools.GetDDSInfo(ht), pt.width = Ut.width, pt.height = Ut.height, Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, ht, Ut, Gt, 6, -1, Lt), Ut.isFourCC || 1 ! … [truncated]
+           } else {
+             const At = tt;
+             Ut = Rt.DDSTools.GetDDSInfo(At), pt.width = Ut.width, pt.height = Ut.height, ht && (Ut.sphericalPolynomial = new Lt.f), Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, … [truncated]
+           }
+         bt._setCubeMapTextureParams(pt, Gt, et), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), At && At({
+           isDDS: !0,
+           width: pt.width,
+           info: Ut,
+           data: tt,
+           texture: pt
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L683-L685` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L34-L38) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L683-L685)

```diff
-       _unbindFrameBuffer(ee, Qe) {
-         this._renderTarget && ee.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
-           this.onAfterRenderObservable.notifyObservers(Qe)
+       loadData(tt, pt, ht) {
+         const Lt = Rt.DDSTools.GetDDSInfo(tt),
+           At = (Lt.isRGB || Lt.isLuminance || Lt.mipmapCount > 1) && pt.generateMipMaps && Math.max(Lt.width, Lt.height) >> Lt.mipmapCount - 1 === 1;
+         ht(Lt.width, Lt.height, At, Lt.isFourCC, (() => {
+           Rt.DDSTools.UploadDDSLevels(pt.Vr(), pt, tt, Lt, At, 1)
```

#### 7. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L747` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L43) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L747)

```diff
-   57611: (ee, Qe, je) => {
+   57939: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L749-L750` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L45) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L749-L750)

```diff
-       e: () => re,
-       f: () => oe
+       d: () => et
```

#### 9. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L752-L760` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L47-L51) · [Before (L752-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L752-L760)

```diff
-     var le = je(44558),
-       Me = je(41958),
-       ae = je(40942),
-       Re = je(44281),
-       ne = je(44746);
-     const Ye = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(44818),
+       bt = ht(41232),
+       Ut = ht(41329);
```

#### 10. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L762-L809` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L53-L54) · [Before (L762-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L762-L809)

```diff
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
-         this._fullscreenViewport = new Me.b(0, 0, 1, 1);
-         const je = Qe.positions ?? Ye.positions,
-           ae = Qe.indices ?? Ye.indices;
-         this.engine = ee, this._vertexBuffers = {
-           [le.m.PositionKind]: new le.m(ee, je, le.m.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = ee.createIndexBuffer(ae), this._indexBufferLength = ae.length, this._onContextRestoredObserver = ee.Zw.add((() => {
-           this._indexBuffer = ee.createIndexBuffer(ae);
-           for (const ee in this._vertexBuffers) {
-             this._vertexBuffers[ee]._rebuild()
-           }
-         }))
-       }
-       setViewport() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
- ... (32 more removed lines; see GitHub link above)
+       constructor(tt, pt, ht, Lt) {
+         this.name = tt, this.worldAxisForNormal = pt, this.worldAxisForFileX = ht, this.worldAxisForFileY = Lt
```

#### 11. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L813-L873` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L58-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L58-L100) · [Before (L813-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L813-L873)

```diff
-       static RegisterShaderCodeProcessing(ee, Qe) {
-         Qe ? oe._CustomShaderCodeProcessing[ee ?? ""] = Qe : delete oe._CustomShaderCodeProcessing[ee ?? ""]
-       }
-       static _GetShaderCodeProcessing(ee) {
-         return oe._CustomShaderCodeProcessing[ee] ?? oe._CustomShaderCodeProcessing[""]
-       }
-       get name() {
-         return this.options.name
-       }
-       set name(ee) {
-         this.options.name = ee
-       }
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
-       }
-       get drawWrapper() {
- ... (45 more removed lines; see GitHub link above)
+       static _NearestPow2Floor(tt) {
+         return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(tt) {
+         if (!tt.isCube) return null;
+         tt.bJ()?.Vr().flushFramebuffer();
+         const pt = tt.getSize().width,
+           ht = tt._sphericalPolynomialTargetSize,
+           Lt = ht > 0 ? this._NearestPow2Floor(ht) : 0,
+           Rt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
+           At = Lt > 0 && Lt < pt && Rt,
+           bt = At ? Math.max(0, Math.round(Math.log2(pt / Lt))) : 0,
+           Ut = At ? Math.max(1, Math.floor(pt / Math.pow(2, bt))) : pt,
+           Gt = tt.readPixels(0, bt, void 0, !1),
+           et = tt.readPixels(1, bt, void 0, !1);
+         let kt, mt;
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L875-L882` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L102-L103) · [Before (L875-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L875-L882)

```diff
-       _gatherImports() {}
-       _postConstructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           le = arguments.length > 2 ? arguments[2] : void 0,
-           Me = arguments.length > 3 ? arguments[3] : void 0;
-         this._importPromises.length = 0, Me && this._importPromises.push(...Me);
-         const ae = this.options.engine.isWebGPU && !oe.ForceGLSL;
-         this._gatherImports(ae, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(ae && this._webGPUReady ? je.e(726).then((() => je(68322))) : je.e(715).then((() => je(68159)))), void 0 !== le && le(ae, t … [truncated]
+       static _AreaElement(tt, pt) {
+         return Math.atan2(tt * pt, Math.sqrt(tt * tt + pt * pt + 1))
```

#### 13. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L884-L898` → after: `L105-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L105-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L105-L124) · [Before (L884-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L884-L898)

```diff
-       updateEffect() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           le = arguments.length > 3 ? arguments[3] : void 0,
-           Me = arguments.length > 4 ? arguments[4] : void 0,
-           ae = arguments.length > 5 ? arguments[5] : void 0,
-           ne = arguments.length > 6 ? arguments[6] : void 0,
-           Ye = arguments.length > 7 ? arguments[7] : void 0;
-         const re = oe._GetShaderCodeProcessing(this.name);
-         if (re?.defineCustomBindings) {
-           const le = Qe?.slice() ?? [];
-           le.push(...this.options.uniforms);
-           const Me = je?.slice() ?? [];
-           Me.push(...this.options.samplers), ee = re.defineCustomBindings(this.name, ee, le, Me), Qe = le, je = Me
+       static _DownsampleFace(tt, pt, ht, Lt) {
+         const Rt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
+           At = ht * ht * Lt,
+           bt = new Float32Array(At),
+           Ut = pt / ht,
+           Gt = 1 / (Ut * Ut);
+         for (let kt = 0; kt < ht; kt++) {
+           const tt = Math.floor(kt * Ut),
+             At = Math.floor((kt + 1) * Ut);
+           for (let et = 0; et < ht; et++) {
+             const mt = Math.floor(et * Ut),
+               Tt = Math.floor((et + 1) * Ut),
+               Ot = (kt * ht + et) * Lt;
+             for (let ht = 0; ht < Lt; ht++) {
+               let Ut = 0;
+               for (let bt = tt; bt < At; bt++)
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L900-L931` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L126-L129) · [Before (L900-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L900-L931)

```diff
-         this.options.defines = ee || "";
-         const Ke = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
-           await Promise.all(this._importPromises), this._shadersLoaded = !0
-         };
-         let ie;
-         ie = this.options.extraInitializationsAsync ? async () => {
-           await (Ke?.()), await this.options.extraInitializationsAsync()
-         }: Ke, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
-           vertex: ne ?? this._shaderPath.vertex,
-           fragment: Ye ?? this._shaderPath.fragment
-         }, {
-           attributes: this.options.attributeNames,
-           uniformsNames: Qe || this.options.uniforms,
-           uniformBuffersNames: this.options.uniformBuffers,
-           samplers: je || this.options.samplers,
-           defines: null !== ee ? ee : "",
- ... (16 more removed lines; see GitHub link above)
+         if (tt instanceof Float32Array) return bt;
+         const et = new(0, tt.constructor)(At);
+         for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
+         return et
```

#### 15. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L933-L990` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L131-L142) · [Before (L933-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L933-L990)

```diff
-     }
-     oe.ForceGLSL = !1, oe._CustomShaderCodeProcessing = {}
-   },
-   57636: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       Dispose: () => me,
-       DumpData: () => Pe,
-       DumpDataAsync: () => Ne,
-       DumpFramebuffer: () => fe,
-       DumpTools: () => pe,
-       EncodeImageAsync: () => we,
-       RegisterDumpTools: () => ve
-     });
-     var le = je(44416),
-       Me = je(57611),
-       ae = je(44522),
- ... (42 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
+         if (ht > 0 && tt.size > ht) {
+           const pt = 5 === tt.format ? 4 : 3,
+             Lt = ["right", "left", "up", "down", "front", "back"],
+             Rt = {};
+           for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
+           tt = {
+             ...tt,
+             ...Rt,
+             size: ht
```

#### 16. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L993-L1049` → after: `L145-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L145-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L145-L178) · [Before (L993-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L993-L1049)

```diff
-       }()), await Ke
-     }
-     let Ae = (() => {
-       var ee;
-       let Qe, je = [];
-       return ee = class {
-         static async EncodeImageAsync(ee, Qe, je, le, Me, Re) {
-           const ne = await ie(),
-             Ye = ne.dumpEngine;
-           Ye.engine.setSize(Qe, je, !0);
-           const re = Ye.engine.createRawTexture(ee, Qe, je, 5, !1, !Me, 1);
-           return Ye.renderer.setViewport(), Ye.renderer.applyEffectWrapper(Ye.wrapper), Ye.wrapper.effect._bindTexture("textureSampler", re), Ye.renderer.draw(), re.dispose(), await new Promise(((ee, Qe) => {
-             ae.f.ToBlob(ne.canvas, (je => {
-               je ? ee(je) : Qe(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), le, Re)
-           }))
- ... (41 more removed lines; see GitHub link above)
+         const Lt = new At.b;
+         let Gt = 0;
+         const et = 2 / tt.size,
+           kt = et,
+           mt = .5 * et,
+           Tt = mt - 1;
+         for (let At = 0; At < 6; At++) {
+           const pt = this._FileFaces[At],
+             ht = tt[pt.name];
+           let Ot = Tt;
+           const rt = 5 === tt.format ? 4 : 3;
+           for (let At = 0; At < tt.size; At++) {
+             let ft = Tt;
+             for (let kt = 0; kt < tt.size; kt++) {
+               const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
+               Tt.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1051` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L180-L181) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1051)

```diff
-         je = ee
+         const Ot = 6 * (4 * Math.PI) / 6 / Gt;
+         return Lt.scaleInPlace(Ot), Lt.convertIncidentRadianceToIrradiance(), Lt.convertIrradianceToLambertianRadiance(), At.f.FromHarmonics(Lt)
```

#### 18. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1085` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L186) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1085)

```diff
-   57622: (ee, Qe, je) => {
+   57934: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1087-L1089` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L188) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1087-L1089)

```diff
-       d: () => Ae,
-       h: () => we,
-       i: () => fe
+       DDSTools: () => rt
```

#### 20. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1091-L1177` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L190-L195) · [Before (L1091-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1091-L1177)

```diff
-     var le = je(44912),
-       Me = je(57627),
-       ae = je(44416),
-       Re = je(57604),
-       ne = je(44441),
-       Ye = je(57634),
-       re = je(44419);
-     class oe extends Re.e {
-       getClassName() {
-         return "PassPostProcess"
-       }
-       constructor(ee, Qe) {
-         let je = arguments.length > 4 ? arguments[4] : void 0;
-         const le = {
-           size: "number" === typeof Qe ? Qe : void 0,
-           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
- ... (71 more removed lines; see GitHub link above)
+     var Lt = ht(41267),
+       Rt = ht(42964),
+       At = ht(57939),
+       bt = ht(44903);
+     const Ut = 131072,
+       Gt = 131072;
```

#### 21. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1179-L1202` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L197-L198) · [Before (L1179-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1179-L1202)

```diff
-     function Ae(ee, Qe, je, le, Me, ae, ne, Ye) {
-       const re = Qe.Dw();
-       return Qe.isReady = !1, Me = Me ?? Qe.samplingMode, le = le ?? Qe.type, ae = ae ?? Qe.format, ne = ne ?? Qe.width, Ye = Ye ?? Qe.height, -1 === le && (le = 0), new Promise((oe => {
-         const Ke = new Re.e("postprocess", ee, null, null, 1, null, Me, re, !1, void 0, le, void 0, null, !1, ae);
-         Ke.externalTextureSamplerBinding = !0;
-         const ie = re.createRenderTargetTexture({
-           width: ne,
-           height: Ye
-         }, {
-           generateDepthBuffer: !1,
-           generateMipMaps: !1,
-           generateStencilBuffer: !1,
-           samplingMode: Me,
-           type: le,
-           format: ae
-         });
- ... (8 more removed lines; see GitHub link above)
+     function et(tt) {
+       return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
```

#### 22. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1204-L1329` → after: `L200-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L200-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L200-L227) · [Before (L1204-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1204-L1329)

```diff
-     async function we(ee, Qe, ae) {
-       let ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         oe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-       await async function(ee) {
-         if (ee.isReady()) return;
-         if (ee.loadingError) throw new Error(ee.errorObject?.message || `Texture ${ee.name} errored while loading.`);
-         const Qe = ee.onLoadObservable;
-         if (Qe) return await new Promise((ee => Qe.addOnce((() => ee()))));
-         const je = ee._texture?.onLoadedObservable;
-         if (je) return await new Promise((ee => je.addOnce((() => ee()))));
-         throw new Error(`Cannot determine readiness of texture ${ee.name}.`)
-       }(ee);
-       const ie = ee.getInternalTexture(),
-         Ae = ee.is3D || !!ie?.is3D,
- ... (110 more removed lines; see GitHub link above)
+     const kt = et("DXT1"),
+       mt = et("DXT3"),
+       Tt = et("DXT5"),
+       Ot = et("DX10");
+     class rt {
+       static GetDDSInfo(tt) {
+         const pt = new Int32Array(tt.buffer, tt.byteOffset, 31),
+           ht = new Int32Array(tt.buffer, tt.byteOffset, 35);
+         let Lt = 1;
+         pt[2] & Ut && (Lt = Math.max(1, pt[7]));
+         const Rt = pt[21],
+           At = Rt === Ot ? ht[32] : 0;
+         let bt = 0;
+         switch (Rt) {
+           case 113:
+             bt = 2;
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1331-L1333` → after: `L229-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L229-L250) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1331-L1333)

```diff
-             throw Error("Render to texture failed.")
-           } finally {
-             fe.dispose(), we.dispose()
+         }
+         return {
+           width: pt[4],
+           height: pt[3],
+           mipmapCount: Lt,
+           isFourCC: 4 === (4 & pt[20]),
+           isRGB: 64 === (64 & pt[20]),
+           isLuminance: (pt[20] & Gt) === Gt,
+           isCube: 512 === (512 & pt[28]),
+           isCompressed: Rt === kt || Rt === mt || Rt === Tt,
+           dxgiFormat: At,
+           textureType: bt
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         const Ut = new Float32Array(Lt),
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1335` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L252) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1335)

```diff
-         }(ee, Ne, Pe, ne, Ye, oe)
+         return Ut
```

#### 25. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1337-L1344` → after: `L254-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L254-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L254-L264) · [Before (L1337-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1337-L1344)

```diff
-       let me = await ee.readPixels(ne, Ye);
-       if (!me) throw new Error(`Failed to read pixels from texture ${ee.name}.`);
-       if (me instanceof Float32Array) {
-         const ee = new Uint8Array(me.length);
-         let Qe = me.length;
-         for (; Qe--;) {
-           const je = me[Qe];
-           ee[Qe] = Math.round(255 * (0, Ke.Clamp)(je))
+       static _GetHalfFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         if (rt.StoreLODInAlphaChannel) {
+           const Ut = new Uint16Array(Lt),
+             Gt = new Uint16Array(Rt, ht);
+           let et = 0;
+           for (let ht = 0; ht < pt; ht++)
+             for (let pt = 0; pt < tt; pt++) {
+               const Lt = 4 * (pt + ht * tt);
+               Ut[et] = Gt[Lt], Ut[et + 1] = Gt[Lt + 1], Ut[et + 2] = Gt[Lt + 2], Ut[et + 3] = (0, bt.h)(At), et += 4
+             }
+           return Ut
```

#### 26. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1346-L1358` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L266-L276) · [Before (L1346-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1346-L1358)

```diff
-         me = ee
-       }
-       const pe = Ne * Pe,
-         ce = 4 * pe;
-       if (me.length !== ce) {
-         const ee = 0 === pe ? 0 : me.length / pe;
-         if (1 === ee || 2 === ee || 3 === ee) {
-           const Qe = new Uint8Array(ce);
-           for (let je = 0, le = 0, Me = 0; je < pe; je++, Me += 4) {
-             const je = me[le++];
-             if (1 === ee) {
-               Qe[Me] = je, Qe[Me + 1] = je, Qe[Me + 2] = je, Qe[Me + 3] = 255;
-               continue
+         return new Uint16Array(Rt, ht, Lt)
+       }
+       static _GetFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         if (rt.StoreLODInAlphaChannel) {
+           const bt = new Float32Array(Lt),
+             Ut = new Float32Array(Rt, ht);
+           let Gt = 0;
+           for (let ht = 0; ht < pt; ht++)
+             for (let pt = 0; pt < tt; pt++) {
+               const Lt = 4 * (pt + ht * tt);
+               bt[Gt] = Ut[Lt], bt[Gt + 1] = Ut[Lt + 1], bt[Gt + 2] = Ut[Lt + 2], bt[Gt + 3] = At, Gt += 4
```

#### 27. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1366-L1723` → after: `L290-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L290-L297) · [Before (L1366-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1366-L1723)

```diff
-       return me
-     }
-     const fe = {
-       CreateResizedCopy: function(ee, Qe, je) {
-         let ae = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const Re = ee.yE(),
-           ne = Re.Dw(),
-           Ye = new Me.b("resized" + ee.name, {
-             width: Qe,
-             height: je
-           }, Re, !ee.noMipmap, !0, ee._texture.type, !1, ee.samplingMode, !1);
-         Ye.wrapU = ee.wrapU, Ye.wrapV = ee.wrapV, Ye.uOffset = ee.uOffset, Ye.vOffset = ee.vOffset, Ye.uScale = ee.uScale, Ye.vScale = ee.vScale, Ye.uAng = ee.uAng, Ye.vAng = ee.vAng, Ye.wAng = ee.wAng, Ye.coordinatesIndex = ee.coordinatesIndex, Ye.level = ee.level, Ye.anisotropi … [truncated]
-         const re = new oe("pass", 1, null, ae ? le.d.BILINEAR_SAMPLINGMODE : le.d.NEAREST_SAMPLINGMODE, ne, !1, 0);
-         return re.externalTextureSamplerBinding = !0, re.onEffectCreatedObservable.addOnce((Qe => {
-           Qe.executeWhenCompiled((() => {
-             re.onApply = function(Qe) {
- ... (342 more removed lines; see GitHub link above)
+       static _GetFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, bt) {
+         const Ut = new Uint8Array(Rt),
+           Gt = new Float32Array(At, ht);
+         let et = 0;
+         for (let kt = 0; kt < pt; kt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + kt * tt);
+             Ut[et] = 255 * (0, Lt.Clamp)(Gt[ht]), Ut[et + 1] = 255 * (0, Lt.Clamp)(Gt[ht + 1]), Ut[et + 2] = 255 * (0, Lt.Clamp)(Gt[ht + 2]), rt.StoreLODInAlphaChannel ? Ut[et + 3] = bt : Ut[et + 3] = 255 * (0, Lt.Clamp)(Gt[ht + 3]), et += 4
```

#### 28. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1725-L1726` → after: `L299-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L299-L308) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1725-L1726)

```diff
-           static _Parse(Qe, je, le, Me) {
-             return re.c.Parse((() => new ee(Qe.name, Qe.fragmentUrl, Qe.parameters, Qe.samplers, Qe.options, je, Qe.renderTargetSamplingMode, Qe._engine, Qe.reusable, Qe.defines, Qe.textureType, Qe.vertexUrl, Qe.indexParameters, !1, Qe.textureFormat)), Qe, le, Me)
+         return Ut
+       }
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, Ut) {
+         const Gt = new Uint8Array(Rt),
+           et = new Uint16Array(At, ht);
+         let kt = 0;
+         for (let mt = 0; mt < pt; mt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + mt * tt);
+             Gt[kt] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht])), Gt[kt + 1] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 1])), Gt[kt + 2] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 2])), rt.StoreLODInAlphaChannel ? Gt[kt + 3] = Ut : Gt[kt + 3] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 3])), kt … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1728-L1964` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L310) · [Before (L1728-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1728-L1964)

```diff
-         }, (() => {
-           const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           Qe = [(0, Ye.J)()], ne = [(0, Ye.J)()], Ke = [(0, Ye.J)()], we = [(0, Ye.J)()], fe = [(0, Ye.J)()], Pe = [(0, Ye.o)()], me = [(0, Ye.J)()], pe = [(0, Ye.J)()], ce = [(0, Ye.J)()], ve = [(0, Ye.J)()], Se = [(0, Ye.J)()], he = [(0, Ye.J)()], Ge = [(0, Ye.J)()], Fe = [(0,  … [truncated]
-             kind: "getter",
-             name: "name",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "name" in ee,
-               get: ee => ee.name
-             },
-             metadata: je
-           }, null, Be), (0, le.h)(ee, null, ce, {
-             kind: "getter",
-             name: "alphaMode",
-             static: !1,
- ... (221 more removed lines; see GitHub link above)
+         return Gt
```

#### 30. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1966-L1976` → after: `L312-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L312-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L312-L321) · [Before (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1966-L1976)

```diff
-       constructor(ee) {
-         let Qe = arguments.length > 2 ? arguments[2] : void 0;
-         const je = {
-           name: ee,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Me.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: ae.FragmentUrl,
-           ...Qe
-         };
-         je.engine || (je.engine = Me.b.LastCreatedEngine), super(je)
+       static _GetRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = new Uint8Array(Lt),
+           kt = new Uint8Array(Rt, ht);
+         let mt = 0;
+         for (let Tt = 0; Tt < pt; Tt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + Tt * tt);
+             et[mt] = kt[ht + At], et[mt + 1] = kt[ht + bt], et[mt + 2] = kt[ht + Ut], et[mt + 3] = kt[ht + Gt], mt += 4
+           }
+         return et
```

#### 31. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1978-L1982` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L323-L324) · [Before (L1978-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1978-L1982)

```diff
-     }
-     ae.FragmentUrl = "pass";
-     class Re extends le.f {
-       _gatherImports(ee, Qe) {
-         ee ? (this._webGPUReady = !0, Qe.push(Promise.all([je.e(735).then((() => je(68381)))]))) : Qe.push(Promise.all([je.e(736).then((() => je(68385)))])), super._gatherImports(ee, Qe)
+       static _ExtractLongWordOrder(tt) {
+         return 0 === tt || 255 === tt || -16777216 === tt ? 0 : 1 + rt._ExtractLongWordOrder(tt >> 8)
```

#### 32. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1984-L1993` → after: `L326-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L326-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L326-L335) · [Before (L1984-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1984-L1993)

```diff
-       constructor(ee) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: ee,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Me.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Re.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
+       static _GetRGBArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         const Gt = new Uint8Array(Lt),
+           et = new Uint8Array(Rt, ht);
+         let kt = 0;
+         for (let mt = 0; mt < pt; mt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 3 * (pt + mt * tt);
+             Gt[kt] = et[ht + At], Gt[kt + 1] = et[ht + bt], Gt[kt + 2] = et[ht + Ut], kt += 3
+           }
+         return Gt
```

#### 33. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1995-L1996` → after: `L337-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L337-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L337-L346) · [Before (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1995-L1996)

```diff
-       get face() {
-         return this._face
+       static _GetLuminanceArrayBuffer(tt, pt, ht, Lt, Rt) {
+         const At = new Uint8Array(Lt),
+           bt = new Uint8Array(Rt, ht);
+         let Ut = 0;
+         for (let Gt = 0; Gt < pt; Gt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = pt + Gt * tt;
+             At[Ut] = bt[ht], Ut++
+           }
+         return At
```

#### 34. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L1998-L2001` → after: `L348-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L348-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L348-L368) · [Before (L1998-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L1998-L2001)

```diff
-       set face(ee) {
-         if (!(ee < 0 || ee > 5)) switch (this._face = ee, this._face) {
-           case 0:
-             this.updateEffect("#define POSITIVEX");
+       static UploadDDSLevels(tt, pt, ht, Lt, bt, Gt) {
+         let et = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           ft = arguments.length > 7 ? arguments[7] : void 0,
+           Kt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           it = null;
+         Lt.sphericalPolynomial && (it = []);
+         const qt = !!tt.getCaps().s3tc;
+         pt.generateMipMaps = bt;
+         const ot = new Int32Array(ht.buffer, ht.byteOffset, 31);
+         let It, Qt, Yt, Bt, Dt, Mt, Ct, jt = 0,
+           lt = 0,
+           Xt = 1;
+         if (542327876 !== ot[0]) return void Rt.c.Error("Invalid magic number in DDS header");
+         if (!Lt.isFourCC && !Lt.isRGB && !Lt.isLuminance) return void Rt.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (Lt.isCompressed && !qt) return void Rt.c.Error("Compressed textures are not supported on this platform.");
+         let st = ot[22];
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2003-L2004` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L370-L371) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2003-L2004)

```diff
-           case 1:
-             this.updateEffect("#define NEGATIVEX");
+           case mt:
+             Xt = 16, lt = 33778;
```

#### 36. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2006-L2007` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L373-L374) · [Before (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2006-L2007)

```diff
-           case 2:
-             this.updateEffect("#define POSITIVEY");
+           case Tt:
+             Xt = 16, lt = 33779;
```

#### 37. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2009-L2010` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L376-L377) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2009-L2010)

```diff
-           case 3:
-             this.updateEffect("#define NEGATIVEY");
+           case 113:
+             dt = !0, st = 64;
```

#### 38. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2012-L2013` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L379-L380) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2012-L2013)

```diff
-           case 4:
-             this.updateEffect("#define POSITIVEZ");
+           case 116:
+             dt = !0, st = 128;
```

#### 39. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2015-L2016` → after: `L382-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L382-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L382-L452) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2015-L2016)

```diff
-           case 5:
-             this.updateEffect("#define NEGATIVEZ")
+           case Ot: {
+             Bt += 20;
+             let tt = !1;
+             switch (Lt.dxgiFormat) {
+               case 10:
+                 dt = !0, st = 64, tt = !0;
+                 break;
+               case 2:
+                 dt = !0, st = 128, tt = !0;
+                 break;
+               case 88:
+                 Lt.isRGB = !0, Lt.isFourCC = !1, st = 32, tt = !0
+             }
+             if (tt) break
+           }
+           default:
+ ... (55 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L2020` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/673.js#L468) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/673.js#L2020)

```diff
-     Re.FragmentUrl = "passCube"
+     rt.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/674.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/674.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148)

#### 1. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L4)

```diff
-   57645: (ee, Qe, je) => {
+   57960: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L6)

```diff
-       _HDRTextureLoader: () => oe
+       _ENVTextureLoader: () => Mt
```

#### 3. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L80` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L8-L37) · [Before (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L8-L80)

```diff
-     var le = je(40916);
-     class Me {
-       static ConvertPanoramaToCubemap(ee, Qe, je, le) {
-         let Me, ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ee.length != Qe * je * 3) {
-           if (ee.length != Qe * je * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Me = 4
-         } else Me = 3;
-         return {
-           front: this.CreateCubemapTexture(le, this.FACE_FRONT, ee, Qe, je, ae, Re, Me),
-           back: this.CreateCubemapTexture(le, this.FACE_BACK, ee, Qe, je, ae, Re, Me),
-           left: this.CreateCubemapTexture(le, this.FACE_LEFT, ee, Qe, je, ae, Re, Me),
-           right: this.CreateCubemapTexture(le, this.FACE_RIGHT, ee, Qe, je, ae, Re, Me),
-           up: this.CreateCubemapTexture(le, this.FACE_UP, ee, Qe, je, ae, Re, Me),
- ... (57 more removed lines; see GitHub link above)
+     var Lt = ht(44771),
+       Rt = ht(41225),
+       At = ht(41267),
+       bt = ht(44818),
+       Ut = ht(44681),
+       Gt = ht(44821),
+       et = (ht(44923), ht(57969)),
+       kt = ht(42964),
+       mt = (ht(57980), ht(57996), ht(44897));
+     const Tt = "image/png",
+       Ot = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function rt(tt) {
+       const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+       let ht = 0;
+       for (let bt = 0; bt < Ot.length; bt++)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L84-L85` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L41-L51) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L84-L85)

```diff
-       let je, le = "";
-       for (let Me = Qe; Me < ee.length - Qe && (je = String.fromCharCode(ee[Me]), "\n" != je); Me++) le += je;
+       const ht = (pt = ft(pt)).specular;
+       let Lt = Math.log2(pt.width);
+       if (Lt = Math.round(Lt) + 1, ht.mipmaps.length !== 6 * Lt) throw new Error(`Unsupported specular mipmaps number "${ht.mipmaps.length}"`);
+       const Rt = new Array(Lt);
+       for (let At = 0; At < Lt; At++) {
+         Rt[At] = new Array(6);
+         for (let Lt = 0; Lt < 6; Lt++) {
+           const bt = ht.mipmaps[6 * At + Lt];
+           Rt[At][Lt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + bt.position, bt.length)
+         }
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L89-L91` → after: `L55-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L55-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L55-L123) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L89-L91)

```diff
-     function ne(ee) {
-       let Qe = Re(ee, 0);
-       if ("#" != Qe[0] || "?" != Qe[1]) throw "Bad HDR Format.";
+     function it(tt, pt) {
+       pt = ft(pt);
+       const ht = new Array(6),
+         Lt = pt.irradiance?.irradianceTexture;
+       if (Lt) {
+         if (6 !== Lt.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Lt.faces.length}"`);
+         for (let Rt = 0; Rt < 6; Rt++) {
+           const At = Lt.faces[Rt];
+           ht[Rt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + At.position, At.length)
+         }
+       }
+       return ht
+     }
+ 
+     function qt(tt, pt, ht) {
+       const Lt = (ht = ft(ht)).specular;
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L94-L109` → after: `L126-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L126-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L126-L213) · [Before (L94-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L94-L109)

```diff
-         Me = 0;
-       do {
-         Me += Qe.length + 1, Qe = Re(ee, Me), "FORMAT=32-bit_rle_rgbe" == Qe ? le = !0 : 0 == Qe.length && (je = !0)
-       } while (!je);
-       if (!le) throw "HDR Bad header format, unsupported FORMAT";
-       Me += Qe.length + 1, Qe = Re(ee, Me);
-       const ae = /^-Y (.*) \+X (.*)$/g.exec(Qe);
-       if (!ae || ae.length < 3) throw "HDR Bad header format, no size";
-       const ne = parseInt(ae[2]),
-         Ye = parseInt(ae[1]);
-       if (ne < 8 || ne > 32767) throw "HDR Bad header format, unsupported size";
-       return Me += Qe.length + 1, {
-         height: Ye,
-         width: ne,
-         dataPosition: Me
-       }
+         Kt = null,
+         it = null,
+         qt = null;
+       const It = Ot.getCaps();
+       It.textureLOD ? Ot._features.supportRenderAndCopyToLodForFloatTextures ? It.textureHalfFloatRender && It.textureHalfFloatLinearFiltering ? (rt = !0, tt.type = 2) : It.textureFloatRender && It.textureFloatLinearFiltering && (rt = !0, tt.type = 1) : rt = !1 : (rt = !1, ft = R … [truncated]
+       let Qt = 0;
+       if (rt) Ot.isWebGPU ? (Qt = 1, await ht.e(708).then((() => ht(68555)))) : await ht.e(690).then((() => ht(68562))), Kt = new et.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Ot, !1, void 0, tt.type, void 0, null, !1, void 0, Qt), tt._isRGBD = !1, tt.invertY = !1, it  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+         samplingMode: 3,
+         type: tt.type,
+         format: 5
+       });
+       else if (tt._isRGBD = !0, tt.invertY = !0, ft) {
+         const pt = 3;
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L113-L152` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L217-L222) · [Before (L113-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L113-L152)

```diff
-       return function(ee, Qe) {
-         let je = Qe.height;
-         const le = Qe.width;
-         let Me, Re, ne, Ye, oe, Ke, ie, Ae, we = Qe.dataPosition;
-         const fe = new ArrayBuffer(4 * le),
-           Ne = new Uint8Array(fe),
-           Pe = new ArrayBuffer(Qe.width * Qe.height * 4 * 3),
-           me = new Float32Array(Pe);
-         for (; je > 0;) {
-           if (Me = ee[we++], Re = ee[we++], ne = ee[we++], Ye = ee[we++], 2 != Me || 2 != Re || 128 & ne || Qe.width < 8 || Qe.width > 32767) return re(ee, Qe);
-           if ((ne << 8 | Ye) != le) throw "HDR Bad header format, wrong scan line width";
-           for (Ke = 0, Ae = 0; Ae < 4; Ae++)
-             for (ie = (Ae + 1) * le; Ke < ie;)
-               if (Me = ee[we++], Re = ee[we++], Me > 128) {
-                 if (oe = Me - 128, 0 == oe || oe > ie - Ke) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; oe-- > 0;) Ne[Ke++] = Re
- ... (24 more removed lines; see GitHub link above)
+       const ht = (pt = ft(pt)).irradiance;
+       if (!ht) return;
+       const Lt = new bt.f;
+       Rt.s.FromArrayToRef(ht.x, 0, Lt.x), Rt.s.FromArrayToRef(ht.y, 0, Lt.y), Rt.s.FromArrayToRef(ht.z, 0, Lt.z), Rt.s.FromArrayToRef(ht.xx, 0, Lt.xx), Rt.s.FromArrayToRef(ht.yy, 0, Lt.yy), Rt.s.FromArrayToRef(ht.zz, 0, Lt.zz), Rt.s.FromArrayToRef(ht.yz, 0, Lt.yz), Rt.s.FromArray … [truncated]
+     }
+     var Dt = ht(58e3);
```

#### 8. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L157-L169` → after: `L227-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L227-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/674.js#L227-L333) · [Before (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/674.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(ee, Qe, je) {
-         const le = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
-           Me = ne(le),
-           ae = Ye(le, Me),
-           Re = Me.width * Me.height,
-           re = new Float32Array(4 * Re);
-         for (let ne = 0; ne < Re; ne += 1) re[4 * ne] = ae[3 * ne], re[4 * ne + 1] = ae[3 * ne + 1], re[4 * ne + 2] = ae[3 * ne + 2], re[4 * ne + 3] = 1;
-         je(Me.width, Me.height, Qe.generateMipMaps, !1, (() => {
-           const ee = Qe.Dw();
-           Qe.type = 1, Qe.format = 5, Qe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Qe, re)
+       loadCubeData(tt, pt, ht, Lt, Rt) {
+         if (Array.isArray(tt)) return;
+         const At = rt(tt);
+         if (At) {
+           pt.width = At.width, pt.height = At.width;
+           try {
+             (0, Dt.c)(), Bt(pt, At), qt(pt, tt, At).then((() => {
+               pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
+             }), (tt => {
+               Rt?.("Can not upload environment levels", tt)
+             }))
+           } catch (bt) {
+             Rt?.("Can not upload environment file", bt)
+           }
+         } else Rt && Rt("Can not parse the environment file", null)
+       }
+ ... (91 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/675.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/675.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70)

#### 1. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L4)

```diff
-   57654: (ee, Qe, je) => {
+   57942: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L6)

```diff
-       _KTXTextureLoader: () => we
+       _IESTextureLoader: () => Ut
```

#### 3. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L51` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L8) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L8-L51)

```diff
-     var le = je(42668);
-     class Me {
-       constructor(ee, Qe) {
-         if (this.data = ee, this.isInvalid = !1, !Me.IsValid(ee)) return this.isInvalid = !0, void le.d.Error("texture missing KTX identifier");
-         const je = Uint32Array.BYTES_PER_ELEMENT,
-           ae = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * je),
-           Re = 67305985 === ae.getUint32(0, !0);
-         return this.glType = ae.getUint32(1 * je, Re), this.glTypeSize = ae.getUint32(2 * je, Re), this.glFormat = ae.getUint32(3 * je, Re), this.glInternalFormat = ae.getUint32(4 * je, Re), this.glBaseInternalFormat = ae.getUint32(5 * je, Re), this.pixelWidth = ae.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ee, Qe) {
-         switch (this.loadType) {
-           case Me.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ee, Qe);
-           case Me.TEX_2D:
-           case Me.COMPRESSED_3D:
-           case Me.TEX_3D:
- ... (28 more removed lines; see GitHub link above)
+     var Lt = ht(41267);
```

#### 4. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L53-L55` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L10-L11) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L53-L55)

```diff
-     function oe(ee, Qe) {
-       const je = Qe?.jsDecoderModule || KTX2DECODER;
-       ee && (ee.wasmBaseUrl && (je.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (je.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (je.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function Rt(tt) {
+       return tt.split(" ").filter((tt => "" !== tt)).map((tt => parseFloat(tt)))
```

#### 5. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L58-L241` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L14-L17) · [Before (L58-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L58-L241)

```diff
-     function Ke(ee) {
-       let Qe;
-       "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = je => {
-         if (je.data) switch (je.data.action) {
-           case "init": {
-             const le = je.data.urls;
-             le && (le.jsDecoderModule && "undefined" === typeof ee && (importScripts(le.jsDecoderModule), ee = KTX2DECODER), oe(le)), je.data.wasmBinaries && oe(void 0, {
-               ...je.data.wasmBinaries,
-               jsDecoderModule: ee
-             }), Qe = new ee.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             ee.KTX2Decoder.DefaultDecoderOptions = je.data.options;
- ... (168 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       for (; ht.length !== pt;) {
+         const pt = Rt(tt.lines[tt.index++]);
+         ht.push(...pt)
```

#### 6. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L245-L290` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L21-L44) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L245-L290)

```diff
-     function Ae(ee) {
-       switch (ee) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
- ... (30 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht) {
+       let Rt = 0,
+         At = 0,
+         bt = 0,
+         Ut = 0,
+         Gt = 0,
+         et = 0;
+       for (let Lt = 0; Lt < tt.numberOfHorizontalAngles - 1; Lt++)
+         if (ht < tt.horizontalAngles[Lt + 1] || Lt === tt.numberOfHorizontalAngles - 2) {
+           At = Lt, bt = tt.horizontalAngles[Lt], Ut = tt.horizontalAngles[Lt + 1];
+           break
+         } for (let Lt = 0; Lt < tt.numberOfVerticalAngles - 1; Lt++)
+         if (pt < tt.verticalAngles[Lt + 1] || Lt === tt.numberOfVerticalAngles - 2) {
+           Rt = Lt, Gt = tt.verticalAngles[Lt], et = tt.verticalAngles[Lt + 1];
+           break
+         } const kt = Ut - bt,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L366-L374` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L50-L51) · [Before (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L366-L374)

```diff
-       loadCubeData(ee, Qe, je, le) {
-         if (Array.isArray(ee)) return;
-         Qe._invertVScale = !Qe.invertY;
-         const ae = Qe.Dw(),
-           Re = new Me(ee, 6),
-           ne = Ae(Re.glInternalFormat);
-         null !== ne ? (Qe.format = ne, Qe._useSRGBBuffer = ae._getUseSRGBBuffer(!0, !Qe.generateMipMaps), Qe._gammaSpace = !0) : Qe.format = Re.glInternalFormat;
-         const Ye = Re.numberOfMipmapLevels > 1 && Qe.generateMipMaps;
-         ae._unpackFlipY(!0), Re.uploadLevels(Qe, Qe.generateMipMaps), Qe.width = Re.pixelWidth, Qe.height = Re.pixelHeight, ae._setCubeMapTextureParams(Qe, Ye, Re.numberOfMipmapLevels - 1), Qe.isReady = !0, Qe.onLoadedObservable.notifyObservers(Qe), Qe.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L376-L424` → after: `L53-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L53-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/675.js#L53-L98) · [Before (L376-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/675.js#L376-L424)

```diff
-       loadData(ee, Qe, je, ae) {
-         if (Me.IsValid(ee)) {
-           Qe._invertVScale = !Qe.invertY;
-           const le = new Me(ee, 1),
-             ae = Ae(le.glInternalFormat);
-           null !== ae ? (Qe.format = ae, Qe._useSRGBBuffer = Qe.Dw()._getUseSRGBBuffer(!0, !Qe.generateMipMaps), Qe._gammaSpace = !0) : Qe.format = le.glInternalFormat, je(le.pixelWidth, le.pixelHeight, Qe.generateMipMaps, !0, (() => {
-             le.uploadLevels(Qe, Qe.generateMipMaps)
-           }), le.isInvalid)
-         } else if (ie.IsValid(ee)) {
-           new ie(Qe.Dw())._uploadAsync(ee, Qe, ae).then((() => {
-             je(Qe.width, Qe.height, Qe.generateMipMaps, !0, (() => {}), !1)
-           }), (ee => {
-             le.d.Warn(`Failed to load KTX2 texture data: ${ee.message}`), je(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else le.d.Error("texture missing KTX identifier"), je(0, 0, !1, !1, (() => {}), !0)
-       }
- ... (33 more removed lines; see GitHub link above)
+       loadData(tt, pt, ht) {
+         const Lt = function(tt) {
+           const pt = {
+               lines: new TextDecoder("utf-8").decode(tt).split("\n"),
+               index: 0
+             },
+             ht = {
+               version: pt.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (pt.index = 1; pt.lines.length > 0 && !pt.lines[pt.index].includes("TILT=");) pt.index++;
+           pt.lines[pt.index].includes("INCLUDE"), pt.index++;
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/676.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/676.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f)

#### 1. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L4)

```diff
-   57665: (ee, Qe, je) => {
+   57957: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L6)

```diff
-       _TGATextureLoader: () => ne
+       _BasisTextureLoader: () => qt
```

#### 3. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L8)

```diff
-     var le = je(42668);
+     var Lt, Rt = ht(44928),
+       At = ht(42964),
+       bt = ht(45318),
+       Ut = ht(44681);
```

#### 4. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L10-L25` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L13-L23) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L10-L25)

```diff
-     function Me(ee) {
-       let Qe = 0;
-       return {
-         id_length: ee[Qe++],
-         colormap_type: ee[Qe++],
-         image_type: ee[Qe++],
-         colormap_index: ee[Qe++] | ee[Qe++] << 8,
-         colormap_length: ee[Qe++] | ee[Qe++] << 8,
-         colormap_size: ee[Qe++],
-         origin: [ee[Qe++] | ee[Qe++] << 8, ee[Qe++] | ee[Qe++] << 8],
-         width: ee[Qe++] | ee[Qe++] << 8,
-         height: ee[Qe++] | ee[Qe++] << 8,
-         pixel_size: ee[Qe++],
-         flags: ee[17]
-       }
-     }
+     function Gt() {
+       const tt = 0,
+         pt = 1,
+         ht = 2,
+         Lt = 3,
+         Rt = 6,
+         At = 8,
+         bt = 9,
+         Ut = 10,
+         Gt = 14;
+       let et = null;
```

#### 5. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L27-L66` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L25-L58) · [Before (L27-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L27-L66)

```diff
-     function ae(ee, Qe) {
-       if (Qe.length < 19) return void le.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let je = 18;
-       const ae = Me(Qe);
-       if (ae.id_length + je > Qe.length) return void le.d.Error("Unable to load TGA file - Not enough data");
-       je += ae.id_length;
-       let ne, Ye = !1,
-         re = !1,
-         oe = !1;
-       switch (ae.image_type) {
-         case 9:
-           Ye = !0;
-         case 1:
-           re = !0;
-           break;
-         case 10:
- ... (24 more removed lines; see GitHub link above)
+       function kt(tt, pt, ht, Lt, Rt) {
+         const At = tt.getImageTranscodedSizeInBytes(pt, ht, Lt);
+         let bt = new Uint8Array(At);
+         if (!tt.transcodeImage(bt, pt, ht, Lt, 1, 0)) return null;
+         if (Rt) {
+           bt = function(tt, pt, ht, Lt) {
+             const Rt = new Uint16Array(4),
+               At = new Uint16Array(ht * Lt),
+               bt = ht / 4,
+               Ut = Lt / 4;
+             for (let Gt = 0; Gt < Ut; Gt++)
+               for (let Lt = 0; Lt < bt; Lt++) {
+                 const Ut = pt + 8 * (Gt * bt + Lt);
+                 Rt[0] = tt[Ut] | tt[Ut + 1] << 8, Rt[1] = tt[Ut + 2] | tt[Ut + 3] << 8, Rt[2] = (2 * (31 & Rt[0]) + 1 * (31 & Rt[1])) / 3 | (2 * (2016 & Rt[0]) + 1 * (2016 & Rt[1])) / 3 & 2016 | (2 * (63488 & Rt[0]) + 1 * (63488 & Rt[1])) / 3 & 63488, Rt[3] = (2 * (31 & Rt[1]) +  … [truncated]
+                 for (let pt = 0; pt < 4; pt++) {
+                   const bt = tt[Ut + 4 + pt];
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L68-L86` → after: `L60-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L60-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L60-L135) · [Before (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L68-L86)

```diff
-       } else ne = Qe.subarray(je, je + (re ? ae.width * ae.height : ie));
-       switch ((48 & ae.flags) >> 4) {
-         default:
-         case 2:
-           we = 0, Ne = 1, pe = ae.width, fe = 0, Pe = 1, me = ae.height;
-           break;
-         case 0:
-           we = 0, Ne = 1, pe = ae.width, fe = ae.height - 1, Pe = -1, me = -1;
-           break;
-         case 3:
-           we = ae.width - 1, Ne = -1, pe = -1, fe = 0, Pe = 1, me = ae.height;
-           break;
-         case 1:
-           we = ae.width - 1, Ne = -1, pe = -1, fe = ae.height - 1, Pe = -1, me = -1
-       }
-       const ce = "_getImageData" + (oe ? "Grey" : "") + ae.pixel_size + "bits",
- ... (3 more removed lines; see GitHub link above)
+           et || (et = BASIS({
+             wasmBinary: mt.data.wasmBinary
+           })), null !== et && et.then((tt => {
+             BASIS = tt, tt.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === mt.data.action) {
+           const et = mt.data.config,
+             Tt = mt.data.imageData,
+             Ot = new BASIS.BasisFile(Tt),
+             rt = function(tt) {
+               const pt = tt.getHasAlpha(),
+                 ht = tt.getNumImages(),
+                 Lt = [];
+               for (let Rt = 0; Rt < ht; Rt++) {
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L88-L98` → after: `L137-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L137-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L137-L233) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L88-L98)

```diff
-       GetTGAHeader: Me,
-       UploadContent: ae,
-       _getImageData8bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
-         const re = je,
-           oe = Qe,
-           Ke = ee.width,
-           ie = ee.height;
-         let Ae, we, fe, Ne = 0;
-         const Pe = new Uint8Array(Ke * ie * 4);
-         for (fe = le; fe !== ae; fe += Me)
-           for (we = Re; we !== Ye; we += ne, Ne++) Ae = re[Ne], Pe[4 * (we + Ke * fe) + 3] = 255, Pe[4 * (we + Ke * fe) + 2] = oe[3 * Ae + 0], Pe[4 * (we + Ke * fe) + 1] = oe[3 * Ae + 1], Pe[4 * (we + Ke * fe) + 0] = oe[3 * Ae + 2];
+       JSModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let kt = null,
+       mt = null,
+       Tt = 0;
+     const Ot = async () => (kt || (kt = new Promise(((tt, pt) => {
+       mt ? tt(mt) : Rt.j.LoadFileAsync(Rt.j.GetBabylonScriptURL(et.WasmModuleURL)).then((ht => {
+         if ("function" !== typeof URL) return pt("Basis transcoder requires an environment with a URL constructor");
+         const Lt = URL.createObjectURL(new Blob([`(${Gt})()`], {
+           type: "application/javascript"
+         }));
+         mt = new Worker(Lt), async function(tt, pt, ht) {
+           return await new Promise(((Lt, At) => {
+             const bt = pt => {
+               "init" === pt.data.action ? (tt.removeEventListener("message", bt), Lt(tt)) : "error" === pt.data.action && At(pt.data.error || "error initializing worker")
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L101-L156` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L236-L237) · [Before (L101-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L101-L156)

```diff
-       _getImageData16bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
-         const re = je,
-           oe = ee.width,
-           Ke = ee.height;
-         let ie, Ae, we, fe = 0;
-         const Ne = new Uint8Array(oe * Ke * 4);
-         for (we = le; we !== ae; we += Me)
-           for (Ae = Re; Ae !== Ye; Ae += ne, fe += 2) {
-             ie = re[fe + 0] + (re[fe + 1] << 8);
-             const ee = 255 * ((31744 & ie) >> 10) / 31 | 0,
-               Qe = 255 * ((992 & ie) >> 5) / 31 | 0,
-               je = 255 * (31 & ie) / 31 | 0;
-             Ne[4 * (Ae + oe * we) + 0] = ee, Ne[4 * (Ae + oe * we) + 1] = Qe, Ne[4 * (Ae + oe * we) + 2] = je, Ne[4 * (Ae + oe * we) + 3] = 32768 & ie ? 0 : 255
-           }
-         return Ne
-       },
- ... (40 more removed lines; see GitHub link above)
+       TranscodeAsync: rt,
+       LoadTextureFromTranscodeResult: Kt
```

#### 9. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L162-L163` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L243-L261) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(tt, pt, ht, Lt, At) {
+         if (Array.isArray(tt)) return;
+         const bt = pt.Vr().getCaps(),
+           Ut = {
+             supportedCompressionFormats: {
+               etc1: !!bt.etc1,
+               s3tc: !!bt.s3tc,
+               pvrtc: !!bt.pvrtc,
+               etc2: !!bt.etc2,
+               astc: !!bt.astc,
+               bc7: !!bt.bptc
+             }
+           };
+         rt(tt, Ut).then((tt => {
+           const ht = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
+           Kt(pt, tt), pt.Vr()._setCubeMapTextureParams(pt, ht), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L166-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/676.js#L264-L282) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/676.js#L166-L169)

```diff
-         const le = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
-           Re = Me(le);
-         je(Re.width, Re.height, Qe.generateMipMaps, !1, (() => {
-           ae(Qe, le)
+         const Lt = pt.Vr().getCaps(),
+           At = {
+             supportedCompressionFormats: {
+               etc1: !!Lt.etc1,
+               s3tc: !!Lt.s3tc,
+               pvrtc: !!Lt.pvrtc,
+               etc2: !!Lt.etc2,
+               astc: !!Lt.astc,
+               bc7: !!Lt.bptc
+             }
+           };
+         rt(tt, At).then((tt => {
+           const Lt = tt.fileInfo.images[0].levels[0],
+             Rt = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
+           ht(Lt.width, Lt.height, Rt, -1 !== tt.format, (() => {
+             Kt(pt, tt)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 1. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L4-L7)

```diff
-   57669: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       ReadExrDataAsync: () => KQ,
-       _ExrTextureLoader: () => oQ
+   57985: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => it
```

#### 2. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L9-L132` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L8-L49) · [Before (L9-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L9-L132)

```diff
-     var le = je(42668),
-       Me = je(40951),
-       ae = je(44495);
-     const Re = 4,
-       ne = 4,
-       Ye = 1,
-       re = 2,
-       oe = 8,
-       Ke = 65536,
-       ie = Ke >> 3,
-       Ae = 14,
-       we = 65537,
-       fe = 1 << Ae,
-       Ne = fe - 1,
-       Pe = 59,
-       me = 63,
- ... (108 more removed lines; see GitHub link above)
+     var Lt = ht(41258),
+       Rt = ht(41225),
+       At = ht(45318),
+       bt = ht(44987),
+       Ut = ht(44771),
+       Gt = ht(42964),
+       et = ht(44968),
+       kt = ht(44993),
+       mt = ht(41239),
+       Tt = ht(44734),
+       Ot = ht(44943),
+       rt = ht(45031);
+     class ft {
+       get renderList() {
+         return this._renderList
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L134-L163` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L51) · [Before (L134-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L134-L163)

```diff
-           }(ee, Qe);
-         case "lineOrder":
-           return function(ee, Qe) {
-             const je = Fe(ee, Qe);
-             return ve[je]
-           }(ee, Qe);
-         case "float":
-           return ze(ee, Qe);
-         case "v2f":
-           return function(ee, Qe) {
-             return [ze(ee, Qe), ze(ee, Qe)]
-           }(ee, Qe);
-         case "v3f":
-           return function(ee, Qe) {
-             return [ze(ee, Qe), ze(ee, Qe), ze(ee, Qe)]
-           }(ee, Qe);
- ... (14 more removed lines; see GitHub link above)
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L165-L170` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L53-L54) · [Before (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L165-L170)

```diff
-     }
- 
-     function qe(ee) {
-       for (let Qe = 1; Qe < ee.length; Qe++) {
-         const je = ee[Qe - 1] + ee[Qe] - 128;
-         ee[Qe] = je
+       get renderPassIds() {
+         return this._renderPassIds
```

#### 5. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L172-L213` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L56-L57) · [Before (L172-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L172-L213)

```diff
-     }
- 
-     function Je(ee, Qe) {
-       let je = 0,
-         le = Math.floor((ee.length + 1) / 2),
-         Me = 0;
-       const ae = ee.length - 1;
-       for (; !(Me > ae) && (Qe[Me++] = ee[je++], !(Me > ae));) Qe[Me++] = ee[le++]
-     }! function(ee) {
-       ee[ee.NO_COMPRESSION = 0] = "NO_COMPRESSION", ee[ee.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ee[ee.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ee[ee.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ee[ee.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ee[ee.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(ce || (ce = {})),
-     function(ee) {
-       ee[ee.INCREASING_Y = 0] = "INCREASING_Y", ee[ee.DECREASING_Y = 1] = "DECREASING_Y"
-     }(ve || (ve = {}));
-     const We = 20000630;
- 
- ... (26 more removed lines; see GitHub link above)
+       get currentRefreshId() {
+         return this._currentRefreshId
```

#### 6. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L215-L224` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L59-L60) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L215-L224)

```diff
-     }
-     const ye = 32768,
-       Ie = 65535;
- 
-     function He(ee, Qe, je, le, Me) {
-       for (; je < ee;) Qe = Qe << 8 | te(le, Me), je += 8;
-       return {
-         l: Qe >> (je -= ee) & (1 << ee) - 1,
-         c: Qe,
-         lc: je
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 7. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L226-L231` → after: `L62-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L62-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L62-L69) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L226-L231)

```diff
-     }
- 
-     function se(ee, Qe, je, le) {
-       return {
-         c: ee = ee << 8 | te(je, le),
-         lc: Qe += 8
+       setMaterialForRendering(tt, pt) {
+         let ht;
+         ht = Array.isArray(tt) ? tt : [tt];
+         for (let Lt = 0; Lt < ht.length; ++Lt)
+           for (let tt = 0; tt < this.options.numPasses; ++tt) {
+             let Rt = ht[Lt];
+             ht[Lt].qJ && (Rt = ht[Lt].ckt), Rt.setMaterialForRenderPass(this._renderPassIds[tt], void 0 !== pt ? Array.isArray(pt) ? pt[tt] : pt : void 0)
+           }
```

#### 8. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L233-L239` → after: `L71-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L71-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L71-L159) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L233-L239)

```diff
-     }
- 
-     function be(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
-       if (ee == Qe) {
-         if (le < 8) {
-           const ee = se(je, le, Me, ae);
-           je = ee.c, le = ee.lc
+       _freezeActiveMeshes(tt) {
+         this._freezeActiveMeshesCancel = (0, Tt.e)((() => this._checkReadiness()), (() => {
+           if (this._freezeActiveMeshesCancel = null, tt)
+             for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
+           this._prepareRenderingManager(0, !0), this._isFrozen = !0
+         }), ((tt, pt) => {
+           this._freezeActiveMeshesCancel = null, pt ? (Gt.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), tt && Gt.c.Error(tt)) : (Gt.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), tt && (Gt.c.E … [truncated]
+         }))
+       }
+       _unfreezeActiveMeshes() {
+         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
+         for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
+         this._isFrozen = !1
+       }
+       constructor(tt, pt, ht) {
+         this._unObserveRenderList = null, this._renderListHasChanged = (tt, pt) => {
+ ... (73 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L241-L251` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L161) · [Before (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L241-L251)

```diff
-         let ee = je >> (le -= 8);
-         if (ee = new Uint8Array([ee])[0], ne.value + ee > Ye) return null;
-         const Qe = Re[ne.value - 1];
-         for (; ee-- > 0;) Re[ne.value++] = Qe
-       } else {
-         if (!(ne.value < Ye)) return null;
-         Re[ne.value++] = ee
-       }
-       return {
-         c: je,
-         lc: le
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
```

#### 10. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L253-L275` → after: `L163-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L163-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L163-L181) · [Before (L253-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L253-L275)

```diff
-     }
-     const de = new Array(59);
- 
-     function ke(ee, Qe, je, le, Me, ae) {
-       const Re = Qe;
-       let ne = 0,
-         Ye = 0;
-       for (; le <= Me; le++) {
-         if (Re.value - Qe.value > je) return;
-         let re = He(6, ne, Ye, ee, Re);
-         const oe = re.l;
-         if (ne = re.c, Ye = re.lc, ae[le] = oe, oe == me) {
-           if (Re.value - Qe.value > je) throw new Error("Error in HufUnpackEncTable");
-           re = He(8, ne, Ye, ee, Re);
-           let oe = re.l + pe;
-           if (ne = re.c, Ye = re.lc, le + oe > Me + 1) throw new Error("Error in HufUnpackEncTable");
- ... (7 more removed lines; see GitHub link above)
+       initRender(tt, pt) {
+         const ht = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const tt = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (tt.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), tt._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
+       }
+       render() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const ht = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[tt], this.onBeforeRenderObservable.notifyObservers(tt);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(tt);
+         else {
+           const pt = this._prepareRenderingManager(tt),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L277-L283` → after: `L183-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L183-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L183-L227) · [Before (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L277-L283)

```diff
-       }! function(ee) {
-         for (let je = 0; je <= 58; ++je) de[je] = 0;
-         for (let je = 0; je < we; ++je) de[ee[je]] += 1;
-         let Qe = 0;
-         for (let je = 58; je > 0; --je) {
-           const ee = Qe + de[je] >> 1;
-           de[je] = Qe, Qe = ee
+         pt || this.onAfterRenderObservable.notifyObservers(tt), this._engine.currentRenderPassId = ht
+       }
+       _checkReadiness() {
+         const tt = this._scene,
+           pt = this._engine.currentRenderPassId;
+         let ht = !0;
+         tt.getViewMatrix() || tt.updateTransformMatrix();
+         const Lt = this.options.numPasses;
+         for (let Rt = 0; Rt < Lt && ht; Rt++) {
+           const pt = this.renderList ? this.renderList : tt.frameGraph ? tt.meshes : tt.getActiveMeshes().data,
+             At = this.renderList || tt.frameGraph ? pt.length : tt.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[Rt], this.onBeforeRenderObservable.notifyObservers(Rt);
+           let bt = null,
+             Ut = At;
+           this.getCustomRenderList && (bt = this.getCustomRenderList(Rt, pt, At), bt && (Ut = bt.length)), bt || (bt = pt), this.options.doNotChangeAspectRatio || tt.updateTransformMatrix(!0);
+           for (let tt = 0; tt < Ut && ht; ++tt) {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L285-L287` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L229-L241) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L285-L287)

```diff
-         for (let je = 0; je < we; ++je) {
-           const Qe = ee[je];
-           Qe > 0 && (ee[je] = Qe | de[Qe]++ << 6)
+         return this._engine.currentRenderPassId = pt, ht
+       }
+       _prepareRenderingManager() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const ht = this._scene;
+         let Lt, Rt, At = null;
+         const bt = this.renderList ? this.renderList : ht.frameGraph ? ht.meshes : ht.getActiveMeshes().data,
+           Ut = this.renderList || ht.frameGraph ? bt.length : ht.getActiveMeshes().length;
+         if (this.getCustomRenderList && (At = this.getCustomRenderList(tt, bt, Ut)), At) Lt = At.length, Rt = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !pt && !this._engine.isWebGPU) return bt;
+           this._defaultRenderListPrepared = !0, At = bt, Lt = Ut, Rt = !this.renderList || this.forceLayerMaskCheck
```

#### 13. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L289-L332` → after: `L243-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L243-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L243-L251) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L289-L332)

```diff
-       }(ae)
-     }
- 
-     function Oe(ee) {
-       return 63 & ee
-     }
- 
-     function Xe(ee) {
-       return ee >> 6
-     }
- 
-     function xe(ee, Qe, je, le, Me, ae) {
-       const Re = je.value,
-         ne = Ge(Qe, je),
-         Ye = Ge(Qe, je);
-       je.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         const Gt = ht.activeCamera,
+           et = this.cameraForLOD ?? Gt,
+           kt = ht.getBoundingBoxRenderer?.();
+         if (ht._activeMeshesFrozen && this._isFrozen) {
+           if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && kt) {
+             kt.reset();
+             for (let tt = 0; tt < this._activeBoundingBoxes.length; tt++) {
+               const pt = this._activeBoundingBoxes.data[tt];
+               kt.renderList.push(pt)
```

#### 14. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L336-L360` → after: `L256-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L256-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L256-L283) · [Before (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L336-L360)

```diff
-       }(oe, ne, Ye, Ke),
-       function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
-         let re = 0,
-           oe = 0;
-         const Ke = Re,
-           ie = Math.trunc(le.value + (Me + 7) / 8);
-         for (; le.value < ie;) {
-           let Me = se(re, oe, je, le);
-           for (re = Me.c, oe = Me.lc; oe >= Ae;) {
-             const Re = Qe[re >> oe - Ae & Ne];
-             if (Re.len) {
-               oe -= Re.len;
-               const ee = be(Re.lit, ae, re, oe, je, le, ne, Ye, Ke);
-               ee && (re = ee.c, oe = ee.lc)
-             } else {
-               if (!Re.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), kt && kt.reset(), this.renderMeshes) {
+           const tt = ht.getRenderId(),
+             pt = ht.getFrameId();
+           for (let bt = 0; bt < Lt; bt++) {
+             const Lt = At[bt];
+             if (Lt && !Lt.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(Lt, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!Lt.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let At, bt;
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L367-L374` → after: `L290-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L290-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L290-L301) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L367-L374)

```diff
-         const we = 8 - Me & 7;
-         for (re >>= we, oe -= we; oe > 0;) {
-           const ee = Qe[re << Ae - oe & Ne];
-           if (!ee.len) throw new Error("HufDecode issues");
-           {
-             oe -= ee.len;
-             const Qe = be(ee.lit, ae, re, oe, je, le, ne, Ye, Ke);
-             Qe && (re = Qe.c, oe = Qe.lc)
+         if (this.enableBoundingBoxRendering && kt && pt)
+           for (let mt = 0; mt < kt.renderList.length; mt++) {
+             const tt = kt.renderList.data[mt];
+             this._activeBoundingBoxes.push(tt)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const tt = this.particleSystemList || ht.eW;
+           for (let pt = 0; pt < tt.length; pt++) {
+             const ht = tt[pt],
+               Lt = ht.emitter;
+             ht.isStarted() && Lt && (!Lt.position || Lt.isEnabled()) && this._renderingManager.dispatchParticles(ht)
```

#### 16. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L377-L383` → after: `L305-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L305-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L305-L341) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L377-L383)

```diff
-       }(oe, Ke, ee, je, re, Ye, ae, Me, {
-         value: 0
-       })
-     }
- 
-     function Ee(ee) {
-       return 65535 & ee
+         return At
+       }
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(tt, pt, ht, Lt)
+       }
+       setRenderingAutoClearDepthStencil(tt, pt) {
+         let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(tt, pt, ht, Lt), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L385-L388` → after: `L343-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L343-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L343-L742) · [Before (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L385-L388)

```diff
- 
-     function Ve(ee) {
-       const Qe = Ee(ee);
-       return Qe > 32767 ? Qe - 65536 : Qe
+     ft.REFRESHRATE_RENDER_ONCE = 0, ft.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Kt = ht(44716);
+     class it extends At.d {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(tt) {
+         this._objectRenderer.renderListPredicate = tt
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(tt) {
+         this._objectRenderer.renderList = tt
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L390-L397` → after: `L744-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L744-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L744-L809) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L390-L397)

```diff
- 
-     function ue(ee, Qe) {
-       const je = Ve(ee),
-         le = Ve(Qe),
-         Me = je + (1 & le) + (le >> 1);
-       return {
-         a: Me,
-         b: Me - le
+     it.REFRESHRATE_RENDER_ONCE = ft.REFRESHRATE_RENDER_ONCE, it.REFRESHRATE_RENDER_ONEVERYFRAME = ft.REFRESHRATE_RENDER_ONEVERYFRAME, it.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(it.prototype, "noPrePassRenderer") || Object.defineProperty(it.prototype, "noPrePassRenderer", (0, Kt.g)("RenderTargetTexture", "noPrePassRenderer"))
+   },
+   57978: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et,
+       g: () => kt
+     });
+     var Lt = ht(44980),
+       Rt = ht(42300),
+       At = ht(41258),
+       bt = ht(44692),
+       Ut = ht(45161);
+     const Gt = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L400-L407` → after: `L812-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L812-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L812-L931) · [Before (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L400-L407)

```diff
- 
-     function Ze(ee, Qe) {
-       const je = Ee(ee),
-         le = Ee(Qe),
-         Me = je - (le >> 1) & Ie;
-       return {
-         a: le + Me - ye & Ie,
-         b: Me
+     class kt {
+       static RegisterShaderCodeProcessing(tt, pt) {
+         pt ? kt._CustomShaderCodeProcessing[tt ?? ""] = pt : delete kt._CustomShaderCodeProcessing[tt ?? ""]
+       }
+       static _GetShaderCodeProcessing(tt) {
+         return kt._CustomShaderCodeProcessing[tt] ?? kt._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(tt) {
+         this.options.name = tt
+       }
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
+       }
+ ... (104 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L410-L442` → after: `L934-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L934-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L934-L990) · [Before (L410-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L410-L442)

```diff
- 
-     function De(ee, Qe, je, le, Me, ae, Re) {
-       const ne = Re < 16384,
-         Ye = je > Me ? Me : je;
-       let re, oe, Ke = 1;
-       for (; Ke <= Ye;) Ke <<= 1;
-       for (Ke >>= 1, re = Ke, Ke >>= 1; Ke >= 1;) {
-         oe = 0;
-         const Re = oe + ae * (Me - re),
-           Ye = ae * Ke,
-           ie = ae * re,
-           Ae = le * Ke,
-           we = le * re;
-         let fe, Ne, Pe, me;
-         for (; oe <= Re; oe += ie) {
-           let Me = oe;
- ... (17 more removed lines; see GitHub link above)
+     kt.ForceGLSL = !1, kt._CustomShaderCodeProcessing = {}
+   },
+   57996: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       Dispose: () => qt,
+       DumpData: () => it,
+       DumpDataAsync: () => Kt,
+       DumpFramebuffer: () => ft,
+       DumpTools: () => ot,
+       EncodeImageAsync: () => rt,
+       RegisterDumpTools: () => Qt
+     });
+     var Lt = ht(44827),
+       Rt = ht(57978),
+       At = ht(44928),
+       bt = ht(41267),
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L445-L452` → after: `L993-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L993-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L993-L1049) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L445-L452)

```diff
-         if (Me & Ke) {
-           let Me = oe;
-           const ae = oe + le * (je - re);
-           for (; Me <= ae; Me += we) {
-             const je = Me + Ae;
-             let le;
-             le = ne ? ue(ee[Me + Qe], ee[je + Qe]) : Ze(ee[Me + Qe], ee[je + Qe]), fe = le.a, ee[je + Qe] = le.b, ee[Me + Qe] = fe
-           }
+       }()), await mt
+     }
+     let Ot = (() => {
+       var tt;
+       let pt, ht = [];
+       return tt = class {
+         static async EncodeImageAsync(tt, pt, ht, Lt, Rt, bt) {
+           const Ut = await Tt(),
+             Gt = Ut.dumpEngine;
+           Gt.engine.setSize(pt, ht, !0);
+           const et = Gt.engine.createRawTexture(tt, pt, ht, 5, !1, !Rt, 1);
+           return Gt.renderer.setViewport(), Gt.renderer.applyEffectWrapper(Gt.wrapper), Gt.wrapper.effect._bindTexture("textureSampler", et), Gt.renderer.draw(), et.dispose(), await new Promise(((tt, pt) => {
+             At.j.ToBlob(Ut.canvas, (ht => {
+               ht ? tt(ht) : pt(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), Lt, bt)
+           }))
+ ... (41 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L454` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1051) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L454)

```diff
-         re = Ke, Ke >>= 1
+         ht = tt
```

#### 23. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L456` → after: `L1053-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1053-L1056) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L456)

```diff
-       return oe
+       const Tt = await Ot.EncodeImageAsync(ht, tt, pt, Lt, Ut, mt);
+       void 0 !== Rt && At.j.DownloadBlob(Tt, Rt), Tt.type !== Lt && Gt.c.Warn(`DumpData: The requested mimeType '${Lt}' is not supported. The result has mimeType '${Tt.type}' instead.`);
+       const rt = await Tt.arrayBuffer();
+       return kt ? rt : `data:${Lt};base64,${(0,et.m)(rt)}`
```

#### 24. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L459-L460` → after: `L1059-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1059-L1063) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L459-L460)

```diff
-     function eQ(ee) {
-       return new DataView(ee.array.buffer, ee.offset.value, ee.size)
+     function it(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== Rt || Lt || (Rt = ""), Kt(tt, pt, ht, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Rt, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         Lt && Lt(tt)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L463-L486` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1066-L1069) · [Before (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L463-L486)

```diff
-     function QQ(ee) {
-       const Qe = ee.viewer.buffer.slice(ee.offset.value, ee.offset.value + ee.size),
-         je = new Uint8Array(function(ee) {
-           let Qe = ee.byteLength;
-           const je = [];
-           let le = 0;
-           const Me = new DataView(ee);
-           for (; Qe > 0;) {
-             const ee = Me.getInt8(le++);
-             if (ee < 0) {
-               const ae = -ee;
-               Qe -= ae + 1;
-               for (let ee = 0; ee < ae; ee++) je.push(Me.getUint8(le++))
-             } else {
-               const ae = ee;
-               Qe -= 2;
- ... (8 more removed lines; see GitHub link above)
+     function qt() {
+       mt && (mt?.then((tt => {
+         tt.canvas instanceof HTMLCanvasElement && tt.canvas.remove(), tt.dumpEngine && (tt.dumpEngine.engine.dispose(), tt.dumpEngine.renderer.dispose(), tt.dumpEngine.wrapper.dispose())
+       })), mt = null)
```

#### 26. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L489-L493` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1079-L1082) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L489-L493)

```diff
-     function jQ(ee) {
-       const Qe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
-         je = fflate.unzlibSync(Qe),
-         le = new Uint8Array(je.length);
-       return qe(je), Je(je, le), new DataView(le.buffer)
+     function Qt() {
+       if (It) return;
+       It = !0;
+       At.j.DumpData = it, At.j.DumpDataAsync = Kt, At.j.DumpFramebuffer = ft
```

#### 27. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L495-L519` → after: `L1084-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1084-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1084-L1128) · [Before (L495-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L495-L519)

```diff
- 
-     function lQ(ee) {
-       const Qe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
-         je = fflate.unzlibSync(Qe),
-         le = ee.lines * ee.channels * ee.width,
-         Me = 1 == ee.type ? new Uint16Array(le) : new Uint32Array(le);
-       let ae = 0,
-         Re = 0;
-       const ne = new Array(4);
-       for (let Ye = 0; Ye < ee.lines; Ye++)
-         for (let Qe = 0; Qe < ee.channels; Qe++) {
-           let Qe = 0;
-           switch (ee.type) {
-             case 1:
-               ne[0] = ae, ne[1] = ne[0] + ee.width, ae = ne[1] + ee.width;
-               for (let le = 0; le < ee.width; ++le) {
- ... (9 more removed lines; see GitHub link above)
+   },
+   57983: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ot,
+       e: () => rt,
+       h: () => ft
+     });
+     var Lt = ht(45318),
+       Rt = ht(57985),
+       At = ht(44827),
+       bt = ht(57969),
+       Ut = ht(44854),
+       Gt = ht(57991),
+       et = ht(44835);
+     class kt extends bt.b {
+       getClassName() {
+ ... (29 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L521-L562` → after: `L1130-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1130-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1130-L1151) · [Before (L521-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L521-L562)

```diff
-       return new DataView(Me.buffer)
-     }
- 
-     function MQ(ee) {
-       const Qe = ee.viewer,
-         je = {
-           value: ee.offset.value
-         },
-         le = new Uint16Array(ee.width * ee.scanlineBlockSize * (ee.channels * ee.type)),
-         Me = new Uint8Array(ie);
-       let ae = 0;
-       const Re = new Array(ee.channels);
-       for (let re = 0; re < ee.channels; re++) Re[re] = {}, Re[re].start = ae, Re[re].end = Re[re].start, Re[re].nx = ee.width, Re[re].ny = ee.lines, Re[re].size = ee.type, ae += Re[re].nx * Re[re].ny * Re[re].size;
-       const ne = ge(Qe, je),
-         Ye = ge(Qe, je);
-       if (Ye >= ie) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (26 more removed lines; see GitHub link above)
+         set face(tt) {
+           this._effectWrapper.face = tt
+         }
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(tt, pt) {
+           let ht = arguments.length > 4 ? arguments[4] : void 0;
+           const Rt = {
+             size: "number" === typeof pt ? pt : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: ht,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L564` → after: `L1153-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1153-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1153-L1202) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L564)

```diff
-       return new DataView(Ne.buffer)
+         static _Parse(pt, ht, Lt, Rt) {
+           return Ut.d.Parse((() => new tt(pt.name, pt.options, ht, pt.renderTargetSamplingMode, pt._engine, pt.reusable)), pt, Lt, Rt)
+         }
+       }, (() => {
+         const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(ht[Symbol.metadata] ?? null) : void 0;
+         pt = [(0, et.I)()], (0, At.h)(tt, null, pt, {
+           kind: "getter",
+           name: "face",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "face" in tt,
+             get: tt => tt.face
+           },
+           metadata: Rt
+         }, null, Lt), Rt && Object.defineProperty(tt, Symbol.metadata, {
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L566-L653` → after: `L1204-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1204-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1204-L1344) · [Before (L566-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L566-L653)

```diff
-     var aQ, RQ = je(44522);
-     ! function(ee) {
-       ee[ee.Float = 0] = "Float", ee[ee.HalfFloat = 1] = "HalfFloat"
-     }(aQ || (aQ = {}));
-     class nQ {}
-     async function YQ(ee, Qe, je, le) {
-       const Me = {
-         size: 0,
-         viewer: Qe,
-         array: new Uint8Array(Qe.buffer),
-         offset: je,
-         width: ee.dataWindow.xMax - ee.dataWindow.xMin + 1,
-         height: ee.dataWindow.yMax - ee.dataWindow.yMin + 1,
-         channels: ee.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (72 more removed lines; see GitHub link above)
+     async function rt(tt, pt, At) {
+       let Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         et = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         kt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+       await async function(tt) {
+         if (tt.isReady()) return;
+         if (tt.loadingError) throw new Error(tt.errorObject?.message || `Texture ${tt.name} errored while loading.`);
+         const pt = tt.onLoadObservable;
+         if (pt) return await new Promise((tt => pt.addOnce((() => tt()))));
+         const ht = tt._texture?.onLoadedObservable;
+         if (ht) return await new Promise((tt => ht.addOnce((() => tt()))));
+         throw new Error(`Cannot determine readiness of texture ${tt.name}.`)
+       }(tt);
+       const Tt = tt.getInternalTexture(),
+         Ot = tt.is3D || !!Tt?.is3D,
+ ... (125 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L656-L669` → after: `L1348-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1348-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1348-L1363) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L656-L669)

```diff
-       if (1 === Me.type) switch (le) {
-         case aQ.Float:
-           Me.getter = Le, Me.inputSize = re;
-           break;
-         case aQ.HalfFloat:
-           Me.getter = ge, Me.inputSize = re
-       } else {
-         if (2 !== Me.type) throw new Error("Unsupported pixelType " + Me.type + " for " + ee.compression);
-         switch (le) {
-           case aQ.Float:
-             Me.getter = ze, Me.inputSize = ne;
-             break;
-           case aQ.HalfFloat:
-             Me.getter = Te, Me.inputSize = ne
+       const ot = Kt * it,
+         It = 4 * ot;
+       if (qt.length !== It) {
+         const tt = 0 === ot ? 0 : qt.length / ot;
+         if (1 === tt || 2 === tt || 3 === tt) {
+           const pt = new Uint8Array(It);
+           for (let ht = 0, Lt = 0, Rt = 0; ht < ot; ht++, Rt += 4) {
+             const ht = qt[Lt++];
+             if (1 === tt) {
+               pt[Rt] = ht, pt[Rt + 1] = ht, pt[Rt + 2] = ht, pt[Rt + 3] = 255;
+               continue
+             }
+             const At = qt[Lt++];
+             2 !== tt ? (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = qt[Lt++], pt[Rt + 3] = 255) : (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = 0, pt[Rt + 3] = 255)
+           }
+           return pt
```

#### 32. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L672-L687` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1366) · [Before (L672-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L672-L687)

```diff
-       Me.blockCount = Me.height / Me.scanlineBlockSize;
-       for (let ne = 0; ne < Me.blockCount; ne++) Be(Qe, je);
-       const Ye = Me.width * Me.height * Me.outputChannels;
-       switch (le) {
-         case aQ.Float:
-           Me.byteArray = new Float32Array(Ye), Me.textureType = 1, Re && Me.byteArray.fill(1, 0, Ye);
-           break;
-         case aQ.HalfFloat:
-           Me.byteArray = new Uint16Array(Ye), Me.textureType = 2, Re && Me.byteArray.fill(15360, 0, Ye);
-           break;
-         default:
-           throw new Error("Unsupported type: " + le)
-       }
-       let oe = 0;
-       for (const ne of ee.channels) void 0 !== Me.decodeChannels[ne.name] && (Me.channelLineOffsets[ne.name] = oe * Me.width), oe += 2 * ne.pixelType;
-       return Me.bytesPerLine = Me.width * oe, Me.outLineWidth = Me.width * Me.outputChannels, "INCREASING_Y" === ee.lineOrder ? Me.scanOrder = ee => ee : Me.scanOrder = ee => Me.height - 1 - ee, 4 == Me.outputChannels ? (Me.format = 5, Me.linearSpace = !0) : (Me.format = 6, Me.li … [truncated]
+       return qt
```

#### 33. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L689-L713` → after: `L1368-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1368-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1368-L1606) · [Before (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L689-L713)

```diff
- 
-     function rQ(ee, Qe, je, le) {
-       const Me = {
-         value: 0
-       };
-       for (let ae = 0; ae < ee.height / ee.scanlineBlockSize; ae++) {
-         const Re = he(je, le) - Qe.dataWindow.yMin;
-         ee.size = Ge(je, le), ee.lines = Re + ee.scanlineBlockSize > ee.height ? ee.height - Re : ee.scanlineBlockSize;
-         const ne = ee.size < ee.lines * ee.bytesPerLine && ee.uncompress ? ee.uncompress(ee) : eQ(ee);
-         le.value += ee.size;
-         for (let je = 0; je < ee.scanlineBlockSize; je++) {
-           const le = ae * ee.scanlineBlockSize,
-             Re = je + ee.scanOrder(le);
-           if (Re >= ee.height) continue;
-           const Ye = je * ee.bytesPerLine,
-             re = (ee.height - 1 - Re) * ee.outLineWidth;
- ... (9 more removed lines; see GitHub link above)
+     const ft = {
+       CreateResizedCopy: function(tt, pt, ht) {
+         let At = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const bt = tt.bJ(),
+           Ut = bt.Vr(),
+           Gt = new Rt.e("resized" + tt.name, {
+             width: pt,
+             height: ht
+           }, bt, !tt.noMipmap, !0, tt._texture.type, !1, tt.samplingMode, !1);
+         Gt.wrapU = tt.wrapU, Gt.wrapV = tt.wrapV, Gt.uOffset = tt.uOffset, Gt.vOffset = tt.vOffset, Gt.uScale = tt.uScale, Gt.vScale = tt.vScale, Gt.uAng = tt.uAng, Gt.vAng = tt.vAng, Gt.wAng = tt.wAng, Gt.coordinatesIndex = tt.coordinatesIndex, Gt.level = tt.level, Gt.anisotropi … [truncated]
+         const et = new kt("pass", 1, null, At ? Lt.d.BILINEAR_SAMPLINGMODE : Lt.d.NEAREST_SAMPLINGMODE, Ut, !1, 0);
+         return et.externalTextureSamplerBinding = !0, et.onEffectCreatedObservable.addOnce((pt => {
+           pt.executeWhenCompiled((() => {
+             et.onApply = function(pt) {
+               pt.setTexture("textureSampler", tt)
+             };
+ ... (223 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L717-L718` → after: `L1651-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1651-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1651-L1952) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L717-L718)

```diff
-         }
-       }
+           activate(tt) {
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               ht = arguments.length > 2 ? arguments[2] : void 0;
+             const Lt = null === tt || void 0 !== tt.cameraRigMode ? tt || this.ypt : null,
+               Rt = Lt?.bJ() ?? tt,
+               At = Rt.Vr(),
+               bt = At.getCaps().maxTextureSize,
+               Ut = (pt ? pt.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               Gt = (pt ? pt.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let et = this._options.width || Ut,
+               kt = this._options.height || Gt;
+             const mt = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let Ot = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+               if (this.adaptScaleToCurrentViewport) {
+                 const tt = At.currentViewport;
+ ... (286 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L720-L726` → after: `L1954-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1954-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1954-L1964) · [Before (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L720-L726)

```diff
-     nQ.DefaultOutputType = aQ.HalfFloat, nQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class oQ {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(ee, Qe, je, le, Me) {
-         throw ".exr not supported in Cube."
+   },
+   57991: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt,
+       e: () => At
+     });
+     var Lt = ht(57978),
+       Rt = ht(41251);
+     class At extends Lt.g {
+       _gatherImports(tt, pt) {
+         tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(737).then((() => ht(68621)))]))) : pt.push(Promise.all([ht.e(738).then((() => ht(68629)))])), super._gatherImports(tt, pt)
```

#### 36. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L728-L744` → after: `L1966-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1966-L1976) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L728-L744)

```diff
-       loadData(ee, Qe, je) {
-         const Me = new DataView(ee.buffer),
-           ae = {
-             value: 0
-           },
-           Re = Ce(Me, ae);
-         YQ(Re, Me, ae, nQ.DefaultOutputType).then((ee => {
-           rQ(ee, Re, Me, ae);
-           const le = Re.dataWindow.xMax - Re.dataWindow.xMin + 1,
-             ne = Re.dataWindow.yMax - Re.dataWindow.yMin + 1;
-           je(le, ne, Qe.generateMipMaps, !1, (() => {
-             const je = Qe.Dw();
-             Qe.format = Re.format, Qe.type = ee.textureType, Qe.invertY = !1, Qe._gammaSpace = !Re.linearSpace, ee.byteArray && je._uploadDataToTextureDirectly(Qe, ee.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((ee => {
-           le.d.Error("Failed to load EXR texture: ", ee)
- ... (1 more removed lines; see GitHub link above)
+       constructor(tt) {
+         let pt = arguments.length > 2 ? arguments[2] : void 0;
+         const ht = {
+           name: tt,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: At.FragmentUrl,
+           ...pt
+         };
+         ht.engine || (ht.engine = Rt.d.LastCreatedEngine), super(ht)
```

#### 37. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L747-L765` → after: `L1979-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1979-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1979-L1982) · [Before (L747-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L747-L765)

```diff
-     async function KQ(ee) {
-       const Qe = new DataView(ee),
-         je = {
-           value: 0
-         },
-         Me = Ce(Qe, je);
-       try {
-         const ee = await YQ(Me, Qe, je, aQ.Float);
-         return rQ(ee, Me, Qe, je), ee.byteArray ? {
-           width: Me.dataWindow.xMax - Me.dataWindow.xMin + 1,
-           height: Me.dataWindow.yMax - Me.dataWindow.yMin + 1,
-           data: new Float32Array(ee.byteArray)
-         } : (le.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
- ... (3 more removed lines; see GitHub link above)
+     At.FragmentUrl = "pass";
+     class bt extends Lt.g {
+       _gatherImports(tt, pt) {
+         tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(739).then((() => ht(68638)))]))) : pt.push(Promise.all([ht.e(740).then((() => ht(68647)))])), super._gatherImports(tt, pt)
```

#### 38. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L767-L770` → after: `L1984-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L1984-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/677.js#L1984-L2017) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/677.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+       constructor(tt) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: tt,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: bt.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+       get face() {
+         return this._face
+       }
+       set face(tt) {
+         if (!(tt < 0 || tt > 5)) switch (this._face = tt, this._face) {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/678.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/678.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f)

#### 1. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/678.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/678.js#L4-L6)

```diff
-   57838: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
+   58007: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _HDRTextureLoader: () => kt
```

#### 2. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/678.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/678.js#L8-L14)

```diff
-     var le = je(44284);
-     const Me = "bumpVertex",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+     var Lt = ht(41225);
+     class Rt {
+       static ConvertPanoramaToCubemap(tt, pt, ht, Lt) {
+         let Rt, At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!tt) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (tt.length != pt * ht * 3) {
+           if (tt.length != pt * ht * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Rt = 4
+         } else Rt = 3;
+         return {
+           front: this.CreateCubemapTexture(Lt, this.FACE_FRONT, tt, pt, ht, At, bt, Rt),
+           back: this.CreateCubemapTexture(Lt, this.FACE_BACK, tt, pt, ht, At, bt, Rt),
+           left: this.CreateCubemapTexture(Lt, this.FACE_LEFT, tt, pt, ht, At, bt, Rt),
+           right: this.CreateCubemapTexture(Lt, this.FACE_RIGHT, tt, pt, ht, At, bt, Rt),
+           up: this.CreateCubemapTexture(Lt, this.FACE_UP, tt, pt, ht, At, bt, Rt),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/678.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/678.js#L16-L27)

```diff
-   },
-   57749: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
-     });
-     var le = je(44284);
-     const Me = "bumpVertexDeclaration",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+ 
+     function At(tt, pt, ht, Lt, Rt, At) {
+       Rt > 0 ? (Rt = function(tt, pt) {
+         return pt > 1023 ? tt * Math.pow(2, 1023) * Math.pow(2, pt - 1023) : pt < -1074 ? tt * Math.pow(2, -1074) * Math.pow(2, pt + 1074) : tt * Math.pow(2, pt)
+       }(1, Rt - 136), tt[At + 0] = pt * Rt, tt[At + 1] = ht * Rt, tt[At + 2] = Lt * Rt) : (tt[At + 0] = 0, tt[At + 1] = 0, tt[At + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L29-L41` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/678.js#L82-L86) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/678.js#L29-L41)

```diff
-   },
-   57698: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
-     });
-     var le = je(44284);
-     je(57689), je(57696);
-     const Me = "defaultUboDeclaration",
-       ae = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+ 
+     function bt(tt, pt) {
+       let ht, Lt = "";
+       for (let Rt = pt; Rt < tt.length - pt && (ht = String.fromCharCode(tt[Rt]), "\n" != ht); Rt++) Lt += ht;
+       return Lt
```

#### 5. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L43-L104` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/678.js#L88-L171) · [Before (L43-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/678.js#L43-L104)

```diff
-   },
-   57677: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       defaultVertexShader: () => Ee
-     });
-     var le = je(44284),
-       Me = je(57686);
-     const ae = "defaultVertexDeclaration",
-       Re = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     le.d.IncludesShadersStore[ae] || (le.d.IncludesShadersStore[ae] = Re);
-     const ne = {
-       name: ae,
-       shader: Re
-     };
-     var Ye = je(57689),
-       re = je(57696),
- ... (46 more removed lines; see GitHub link above)
+ 
+     function Ut(tt) {
+       let pt = bt(tt, 0);
+       if ("#" != pt[0] || "?" != pt[1]) throw "Bad HDR Format.";
+       let ht = !1,
+         Lt = !1,
+         Rt = 0;
+       do {
+         Rt += pt.length + 1, pt = bt(tt, Rt), "FORMAT=32-bit_rle_rgbe" == pt ? Lt = !0 : 0 == pt.length && (ht = !0)
+       } while (!ht);
+       if (!Lt) throw "HDR Bad header format, unsupported FORMAT";
+       Rt += pt.length + 1, pt = bt(tt, Rt);
+       const At = /^-Y (.*) \+X (.*)$/g.exec(pt);
+       if (!At || At.length < 3) throw "HDR Bad header format, no size";
+       const Ut = parseInt(At[2]),
+         Gt = parseInt(At[1]);
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/679.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/679.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72)

#### 1. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L4-L188` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L4-L6) · [Before (L4-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L4-L188)

```diff
-   57814: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
-     });
-     var le = je(44284);
-     const Me = "bakedVertexAnimation",
-       ae = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57721: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
- ... (169 more removed lines; see GitHub link above)
+   58009: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _KTXTextureLoader: () => rt
```

#### 2. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L190-L196` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L8-L47) · [Before (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L190-L196)

```diff
-     var le = je(44284);
-     const Me = "logDepthDeclaration",
-       ae = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+     var Lt = ht(42964);
+     class Rt {
+       constructor(tt, pt) {
+         if (this.data = tt, this.isInvalid = !1, !Rt.IsValid(tt)) return this.isInvalid = !0, void Lt.c.Error("texture missing KTX identifier");
+         const ht = Uint32Array.BYTES_PER_ELEMENT,
+           At = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * ht),
+           bt = 67305985 === At.getUint32(0, !0);
+         return this.glType = At.getUint32(1 * ht, bt), this.glTypeSize = At.getUint32(2 * ht, bt), this.glFormat = At.getUint32(3 * ht, bt), this.glInternalFormat = At.getUint32(4 * ht, bt), this.glBaseInternalFormat = At.getUint32(5 * ht, bt), this.pixelWidth = At.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(tt, pt) {
+         switch (this.loadType) {
+           case Rt.COMPRESSED_2D:
+             this._upload2DCompressedLevels(tt, pt);
+           case Rt.TEX_2D:
+           case Rt.COMPRESSED_3D:
+           case Rt.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L198-L209` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L49-L55) · [Before (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L198-L209)

```diff
-   },
-   57867: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "logDepthVertex",
-       ae = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+     Rt.HEADER_LEN = 64, Rt.COMPRESSED_2D = 0, Rt.COMPRESSED_3D = 1, Rt.TEX_2D = 2, Rt.TEX_3D = 3;
+     var At, bt, Ut, Gt = ht(58018),
+       et = ht(44928);
+ 
+     function kt(tt, pt) {
+       const ht = pt?.jsDecoderModule || KTX2DECODER;
+       tt && (tt.wasmBaseUrl && (ht.Transcoder.WasmBaseUrl = tt.wasmBaseUrl), tt.wasmUASTCToASTC && (ht.LiteTranscoder_UASTC_ASTC.WasmModuleURL = tt.wasmUASTCToASTC), tt.wasmUASTCToBC7 && (ht.LiteTranscoder_UASTC_BC7.WasmModuleURL = tt.wasmUASTCToBC7), tt.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L211-L222` → after: `L57-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L57-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L57-L242) · [Before (L211-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L211-L222)

```diff
-   },
-   57740: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "mainUVVaryingDeclaration",
-       ae = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+ 
+     function mt(tt) {
+       let pt;
+       "undefined" === typeof tt && "undefined" !== typeof KTX2DECODER && (tt = KTX2DECODER), onmessage = ht => {
+         if (ht.data) switch (ht.data.action) {
+           case "init": {
+             const Lt = ht.data.urls;
+             Lt && (Lt.jsDecoderModule && "undefined" === typeof tt && (importScripts(Lt.jsDecoderModule), tt = KTX2DECODER), kt(Lt)), ht.data.wasmBinaries && kt(void 0, {
+               ...ht.data.wasmBinaries,
+               jsDecoderModule: tt
+             }), pt = new tt.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L224-L235` → after: `L244-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L244-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L244-L290) · [Before (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L224-L235)

```diff
-   },
-   57696: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "meshUboDeclaration",
-       ae = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+ 
+     function Ot(tt) {
+       switch (tt) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L237-L248` → after: `L292-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L292-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L292-L391) · [Before (L237-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L237-L248)

```diff
-   },
-   57801: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(44284);
-     const Me = "morphTargetsVertex",
-       ae = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+     Tt.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Tt.DefaultNumWorkers = Tt.GetDefaultNumWorkers(), Tt.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L251-L290` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L394) · [Before (L251-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L251-L290)

```diff
-   57781: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
-     });
-     var le = je(44284);
-     const Me = "morphTargetsVertexDeclaration",
-       ae = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57794: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
- ... (24 more removed lines; see GitHub link above)
+   58018: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L294-L300` → after: `L398-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L398-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L398-L426) · [Before (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L294-L300)

```diff
-     var le = je(44284);
-     const Me = "prePassVertex",
-       ae = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+     class Lt {
+       constructor(tt) {
+         this._pendingActions = new Array, this._workerInfos = tt.map((tt => ({
+           workerPromise: Promise.resolve(tt),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const tt of this._workerInfos) tt.workerPromise.then((tt => {
+           tt.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(tt) {
+         this._executeOnIdleWorker(tt) || this._pendingActions.push(tt)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L302-L378` → after: `L428-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L428-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L428-L454) · [Before (L302-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L302-L378)

```diff
-   },
-   57731: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "prePassVertexDeclaration",
-       ae = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57742: (ee, Qe, je) => {
-     je.d(Qe, {
- ... (61 more removed lines; see GitHub link above)
+     class Rt extends Lt {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.DefaultOptions;
+         super([]), this._maxWorkers = tt, this._createWorkerAsync = pt, this._options = ht
+       }
+       push(tt) {
+         if (!this._executeOnIdleWorker(tt))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const pt = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(pt), this._execute(pt, tt)
+           } else this._pendingActions.push(tt)
+       }
+       _execute(tt, pt) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L380-L404` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/679.js#L456-L457) · [Before (L380-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/679.js#L380-L404)

```diff
-   },
-   57827: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "uvVariableDeclaration",
-       ae = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57860: (ee, Qe, je) => {
-     je.d(Qe, {
- ... (9 more removed lines; see GitHub link above)
+     Rt.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/680.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/680.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79)

#### 1. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/680.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/680.js#L4-L6)

```diff
-   57881: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
+   58025: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _TGATextureLoader: () => Ut
```

#### 2. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L40` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/680.js#L8-L24) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/680.js#L8-L40)

```diff
-     var le = je(44284);
-     const Me = "decalFragmentDeclaration",
-       ae = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57984: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(44284);
-     const Me = "depthPrePass",
-       ae = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
- ... (17 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+ 
+     function Rt(tt) {
+       let pt = 0;
+       return {
+         id_length: tt[pt++],
+         colormap_type: tt[pt++],
+         image_type: tt[pt++],
+         colormap_index: tt[pt++] | tt[pt++] << 8,
+         colormap_length: tt[pt++] | tt[pt++] << 8,
+         colormap_size: tt[pt++],
+         origin: [tt[pt++] | tt[pt++] << 8, tt[pt++] | tt[pt++] << 8],
+         width: tt[pt++] | tt[pt++] << 8,
+         height: tt[pt++] | tt[pt++] << 8,
+         pixel_size: tt[pt++],
+         flags: tt[17]
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L42-L53` → after: `L26-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/680.js#L26-L85) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/680.js#L42-L53)

```diff
-   },
-   57909: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(44284);
-     const Me = "lightUboDeclaration",
-       ae = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
+ 
+     function At(tt, pt) {
+       if (pt.length < 19) return void Lt.c.Error("Unable to load TGA file - Not enough data to contain header");
+       let ht = 18;
+       const At = Rt(pt);
+       if (At.id_length + ht > pt.length) return void Lt.c.Error("Unable to load TGA file - Not enough data");
+       ht += At.id_length;
+       let Ut, Gt = !1,
+         et = !1,
+         kt = !1;
+       switch (At.image_type) {
+         case 9:
+           Gt = !0;
+         case 1:
+           et = !0;
+           break;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L182-L183` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/680.js#L88-L171) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/680.js#L182-L183)

```diff
-       name: Me,
-       shader: ae
+       GetTGAHeader: Rt,
+       UploadContent: At,
+       _getImageData8bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = ht,
+           kt = pt,
+           mt = tt.width,
+           Tt = tt.height;
+         let Ot, rt, ft, Kt = 0;
+         const it = new Uint8Array(mt * Tt * 4);
+         for (ft = Lt; ft !== At; ft += Rt)
+           for (rt = bt; rt !== Gt; rt += Ut, Kt++) Ot = et[Kt], it[4 * (rt + mt * ft) + 3] = 255, it[4 * (rt + mt * ft) + 2] = kt[3 * Ot + 0], it[4 * (rt + mt * ft) + 1] = kt[3 * Ot + 1], it[4 * (rt + mt * ft) + 0] = kt[3 * Ot + 2];
+         return it
+       },
+       _getImageData16bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = ht,
+           kt = tt.width,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/681.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/681.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5)

#### 1. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L4-L252` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/681.js#L4) · [Before (L4-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/681.js#L4-L252)

```diff
-   57972: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
-     });
-     var le = je(44284);
-     const Me = "bumpFragment",
-       ae = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57950: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
- ... (233 more removed lines; see GitHub link above)
+   58033: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L254` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/681.js#L6-L7) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/681.js#L254)

```diff
-       geometryPixelShader: () => ze
+       ReadExrDataAsync: () => Tp,
+       _ExrTextureLoader: () => mp
```

#### 3. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L256-L290` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/681.js#L9-L771) · [Before (L256-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/681.js#L256-L290)

```diff
-     var le = je(44284),
-       Me = je(57885),
-       ae = je(57956);
-     const Re = "mrtFragmentDeclaration",
-       ne = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     le.d.IncludesShadersStore[Re] || (le.d.IncludesShadersStore[Re] = ne);
-     const Ye = {
-       name: Re,
-       shader: ne
-     };
-     var re = je(57948),
-       oe = je(57930),
-       Ke = je(57950),
-       ie = je(57709),
-       Ae = je(68453),
-       we = je(68642),
- ... (19 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(41267),
+       At = ht(44903);
+     const bt = 4,
+       Ut = 4,
+       Gt = 1,
+       et = 2,
+       kt = 8,
+       mt = 65536,
+       Tt = mt >> 3,
+       Ot = 14,
+       rt = 65537,
+       ft = 1 << Ot,
+       Kt = ft - 1,
+       it = 59,
+       qt = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/682.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/682.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2)

#### 1. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L4-L56` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L4) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L4-L56)

```diff
-   57814: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
-     });
-     var le = je(44284);
-     const Me = "bakedVertexAnimation",
-       ae = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57721: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
- ... (37 more removed lines; see GitHub link above)
+   58195: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L60` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L8) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L60)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
```

#### 3. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L17) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L69)

```diff
-   57840: (ee, Qe, je) => {
+   58116: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L71` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L19) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L71)

```diff
-       c: () => Re
+       e: () => bt
```

#### 5. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L73-L75` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L21-L23) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L73-L75)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertex",
-       ae = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Lt = ht(44701);
+     const Rt = "bumpVertexDeclaration",
+       At = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
```

#### 6. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L82` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L30) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L82)

```diff
-   57751: (ee, Qe, je) => {
+   58065: (tt, pt, ht) => {
```

#### 7. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L84` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L32) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L84)

```diff
-       c: () => Re
+       e: () => bt
```

#### 8. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L86-L88` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L34-L37) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L86-L88)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertexDeclaration",
-       ae = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "defaultUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L95-L97` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L44-L46) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L95-L97)

```diff
-   68439: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
+   58035: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       defaultVertexShader: () => zt
```

#### 10. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L99-L210` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L48-L51) · [Before (L99-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L99-L210)

```diff
-     var le = je(44284);
-     const Me = "harmonicsFunctions",
-       ae = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57726: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "instancesDeclaration",
-       ae = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
- ... (96 more removed lines; see GitHub link above)
+     var Lt = ht(44701),
+       Rt = ht(58044);
+     const At = "defaultVertexDeclaration",
+       bt = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L216-L218` → after: `L57-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L57-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L57-L90) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L216-L218)

```diff
-     var ie = je(57689);
-     const Ae = "geometryUboDeclaration",
-       we = "#include<sceneUboDeclaration>\n";
+     var Gt = ht(58053),
+       et = ht(58058),
+       kt = ht(58065),
+       mt = ht(58074),
+       Tt = ht(58078),
+       Ot = ht(58083),
+       rt = ht(58085),
+       ft = ht(58094),
+       Kt = ht(58100),
+       it = ht(58103),
+       qt = ht(58107),
+       ot = ht(58116),
+       It = ht(58119),
+       Qt = ht(58121),
+       Yt = ht(58126),
+       Bt = ht(58128),
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L224-L234` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L96-L98) · [Before (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L224-L234)

```diff
-     var Ne = je(57751),
-       Pe = je(68439),
-       me = je(57794),
-       pe = je(57801),
-       ce = je(57804),
-       ve = je(57806),
-       Se = je(57814),
-       he = je(57840),
-       Ge = je(57838);
-     const Fe = "geometryVertexShader",
-       ge = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
+     var xt = ht(58215);
+     const Ht = "defaultVertexShader",
+       Vt = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L236` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/682.js#L100) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/682.js#L236)

```diff
-     const te = [Me.e, ae.b, Re.d, ne.d, Ye.e, Ke, ie.b, fe, Ne.c, Pe.d, me.d, pe.c, ce.d, ve.b, Se.b, he.c, Ge.c];
+     const ct = [Rt.d, Ut, Gt.e, et.b, kt.e, mt.d, Tt.d, Ot.c, rt.c, ft.c, Kt.b, it.b, qt.e, ot.e, It.e, Qt.b, Yt.c, Bt.c, Dt.b, Mt.b, Ct.e, jt.d, lt.c, Xt.d, st.e, dt.c, Wt.e, ut.c, Pt.d, gt.c, Ft.b, nt.d, vt.d, Zt.d, wt, xt.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/683.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/683.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052)

#### 1. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L4-L303) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L4)

```diff
-   57698: (ee, Qe, je) => {
+   58166: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimation",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58085: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+ ... (284 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L11` → after: `L307-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L307-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L307-L335) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L8-L11)

```diff
-     var le = je(44284);
-     je(57689), je(57696);
-     const Me = "defaultUboDeclaration",
-       ae = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     var Lt = ht(44701);
+     const Rt = "prePassVertexDeclaration",
+       At = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58107: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "samplerVertexDeclaration",
+       At = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L18-L20` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L342-L344) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L18-L20)

```diff
-   57876: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       defaultPixelShader: () => De
+   58053: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
```

#### 4. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L22-L25` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L346-L348) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L22-L25)

```diff
-     var le = je(44284),
-       Me = je(57881);
-     const ae = "defaultFragmentDeclaration",
-       Re = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     var Lt = ht(44701);
+     const Rt = "sceneUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
```

#### 5. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L30-L44` → after: `L353-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L353-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L353-L361) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L30-L44)

```diff
-     };
-     var Ye = je(57689),
-       re = je(57696),
-       oe = je(57698),
-       Ke = je(57885),
-       ie = je(57894),
-       Ae = je(57901),
-       we = je(57740),
-       fe = je(57709),
-       Ne = je(57903),
-       Pe = je(57909),
-       me = je(57911),
-       pe = je(57917);
-     const ce = "lightsFragmentFunctions",
-       ve = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
+     }
+   },
+   58208: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "shadowsVertex",
+       At = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L49-L53` → after: `L366-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L366-L374) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L49-L53)

```diff
-     };
-     var he = je(57921),
-       Ge = je(57930);
-     const Fe = "fresnelFunction",
-       ge = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     }
+   },
+   58074: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "uvAttributeDeclaration",
+       At = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
```

#### 7. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L58-L72` → after: `L379-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L379-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L379-L387) · [Before (L58-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L58-L72)

```diff
-     };
-     var Be = je(57935),
-       ze = je(57940),
-       Le = je(57944),
-       Te = je(57946),
-       Ue = je(57948),
-       qe = je(57950),
-       Je = je(57956),
-       We = je(57785),
-       Ce = je(57965),
-       ye = je(57968),
-       Ie = je(57972),
-       He = je(57978);
-     const se = "defaultFragmentAlpha",
-       be = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
+     }
+   },
+   58182: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "uvVariableDeclaration",
+       At = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
```

#### 8. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L77-L87` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/683.js#L392-L401) · [Before (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/683.js#L77-L87)

```diff
-     };
-     var ke = je(57984),
-       Oe = je(57993),
-       Xe = je(58001),
-       xe = je(58005),
-       Ee = je(58009);
-     const Ve = "defaultPixelShader",
-       ue = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     le.d.ShadersStore[Ve] || (le.d.ShadersStore[Ve] = ue);
-     const Ze = [Me.b, ne, Ye.b, re.e, oe.b, Ke.d, ie.d, Ae.e, we.e, fe.d, Ne.e, Pe.c, me.d, pe.c, Se, he.c, Ge.c, te, Be.c, ze.d, Le.b, Te.e, Ue.b, qe.e, Je.e, We.e, Ce.c, ye.e, Ie.b, He.b, de, ke.c, Oe.b, Xe.b, xe.d, Ee.c];
-     for (const eQ of Ze) le.d.IncludesShadersStore[eQ.name] || (le.d.IncludesShadersStore[eQ.name] = eQ.shader);
+     }
+   },
+   58210: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "vertexColorMixing",
+       At = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/684.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/684.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe)

#### 1. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L4)

```diff
-   57968: (ee, Qe, je) => {
+   58221: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L6)

```diff
-       e: () => Re
+       b: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneFragment",
-       ae = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Lt = ht(44701);
+     const Rt = "decalFragmentDeclaration",
+       At = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
```

#### 4. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L17)

```diff
-   57956: (ee, Qe, je) => {
+   58344: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L19)

```diff
-       e: () => Re
+       b: () => bt
```

#### 6. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L21-L23)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneFragmentDeclaration",
-       ae = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Lt = ht(44701);
+     const Rt = "depthPrePass",
+       At = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
```

#### 7. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L30)

```diff
-   58005: (ee, Qe, je) => {
+   58242: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L34-L36)

```diff
-     var le = je(44284);
-     const Me = "fogFragment",
-       ae = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "lightFragmentDeclaration",
+       At = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L43)

```diff
-   57965: (ee, Qe, je) => {
+   58249: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L47-L49)

```diff
-     var le = je(44284);
-     const Me = "fogFragmentDeclaration",
-       ae = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Lt = ht(44701);
+     const Rt = "lightUboDeclaration",
+       At = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L56)

```diff
-   57709: (ee, Qe, je) => {
+   58253: (tt, pt, ht) => {
```

#### 12. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L58)

```diff
-       d: () => Re
+       b: () => bt
```

#### 13. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L60-L62)

```diff
-     var le = je(44284);
-     const Me = "helperFunctions",
-       ae = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Lt = ht(44701);
+     const Rt = "ltcHelperFunctions",
+       At = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L69` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L69-L95) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L69)

```diff
-   57940: (ee, Qe, je) => {
+   58103: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "mainUVVaryingDeclaration",
+       At = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58058: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L73-L75` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L99-L101) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L73-L75)

```diff
-     var le = je(44284);
-     const Me = "imageProcessingDeclaration",
-       ae = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     var Lt = ht(44701);
+     const Rt = "oitDeclaration",
+       At = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L82` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L108) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L82)

```diff
-   57944: (ee, Qe, je) => {
+   58367: (tt, pt, ht) => {
```

#### 17. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L86-L88` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L112-L114) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L86-L88)

```diff
-     var le = je(44284);
-     const Me = "imageProcessingFunctions",
-       ae = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     var Lt = ht(44701);
+     const Rt = "oitFragment",
+       At = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L95` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L121) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L95)

```diff
-   57785: (ee, Qe, je) => {
+   58281: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L97` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L123) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L97)

```diff
-       e: () => Re
+       c: () => bt
```

#### 20. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L99-L101` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L125-L127) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L99-L101)

```diff
-     var le = je(44284);
-     const Me = "logDepthDeclaration",
-       ae = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "reflectionFunction",
+       At = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L108` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L134) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L108)

```diff
-   58001: (ee, Qe, je) => {
+   58273: (tt, pt, ht) => {
```

#### 22. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L112-L114` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L138-L140) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L112-L114)

```diff
-     var le = je(44284);
-     const Me = "logDepthFragment",
-       ae = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "samplerFragmentDeclaration",
+       At = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L121` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L147) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L121)

```diff
-   57885: (ee, Qe, je) => {
+   58053: (tt, pt, ht) => {
```

#### 24. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L123` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L149) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L123)

```diff
-       d: () => Re
+       e: () => bt
```

#### 25. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L125-L127` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L151-L153) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L125-L127)

```diff
-     var le = je(44284);
-     const Me = "objectIdFunctions",
-       ae = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     var Lt = ht(44701);
+     const Rt = "sceneUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
```

#### 26. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L134` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L160) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L134)

```diff
-   57894: (ee, Qe, je) => {
+   58266: (tt, pt, ht) => {
```

#### 27. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L138-L141` → after: `L164-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L164-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/684.js#L164-L179) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/684.js#L138-L141)

```diff
-     var le = je(44284);
-     je(57885);
-     const Me = "prePassDeclaration",
-       ae = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
+     var Lt = ht(44701);
+     const Rt = "shadowsFragmentFunctions",
+       At = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58299: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "textureRepetitionFunctions",
+       At = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/685.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/685.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d)

#### 1. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L4)

```diff
-   57968: (ee, Qe, je) => {
+   58328: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L6` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L6-L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L6)

```diff
-       e: () => Re
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bumpFragment",
+       At = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58311: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L8` → after: `L21-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L21-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L21-L48) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L8)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
+     ht(58273);
+     const Rt = "bumpFragmentFunctions",
+       At = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58302: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bumpFragmentMainFunctions",
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L17` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L17)

```diff
-   57956: (ee, Qe, je) => {
+   58313: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L19)

```diff
-       e: () => Re
+       d: () => bt
```

#### 6. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L21` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L61) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L21)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
```

#### 7. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L30` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L70) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L30)

```diff
-   58005: (ee, Qe, je) => {
+   58078: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L34-L36` → after: `L74-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L74-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L74-L89) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L34-L36)

```diff
-     var le = je(44284);
-     const Me = "fogFragment",
-       ae = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58229: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "objectIdFunctions",
+       At = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L43` → after: `L96-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L96-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L96-L122) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L43)

```diff
-   57965: (ee, Qe, je) => {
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
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L47-L49` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L126-L128) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L47-L49)

```diff
-     var le = je(44284);
-     const Me = "fogFragmentDeclaration",
-       ae = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Lt = ht(44701);
+     const Rt = "openpbrIblFunctions",
+       At = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L56` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L135) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L56)

```diff
-   57709: (ee, Qe, je) => {
+   68946: (tt, pt, ht) => {
```

#### 12. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L58` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L137) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L58)

```diff
-       d: () => Re
+       c: () => bt
```

#### 13. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L60-L62` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L139-L141) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L60-L62)

```diff
-     var le = je(44284);
-     const Me = "helperFunctions",
-       ae = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Lt = ht(44701);
+     const Rt = "openpbrSubsurfaceLayerData",
+       At = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L69` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L148) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L69)

```diff
-   57785: (ee, Qe, je) => {
+   68942: (tt, pt, ht) => {
```

#### 15. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L73-L75` → after: `L152-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L152-L167) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L73-L75)

```diff
-     var le = je(44284);
-     const Me = "logDepthDeclaration",
-       ae = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "openpbrTransmissionLayerData",
+       At = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68693: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "pbrBRDFFunctions",
+       At = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L82` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L174) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L82)

```diff
-   58001: (ee, Qe, je) => {
+   68717: (tt, pt, ht) => {
```

#### 17. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L86-L88` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L178-L180) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L86-L88)

```diff
-     var le = je(44284);
-     const Me = "logDepthFragment",
-       ae = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "pbrFragmentReflectionDeclaration",
+       At = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L95` → after: `L187-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L187-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L187-L252) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L95)

```diff
-   68248: (ee, Qe, je) => {
+   68767: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "pbrIBLFunctions",
+       At = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58281: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L97-L115` → after: `L254-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L254-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L254-L284) · [Before (L97-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L97-L115)

```diff
-       skyPixelShader: () => Pe
-     });
-     var le = je(44284),
-       Me = je(57956),
-       ae = je(57785),
-       Re = je(57965),
-       ne = je(57709),
-       Ye = je(57968),
-       re = je(58001),
-       oe = je(58005);
-     const Ke = "imageProcessingCompatibility",
-       ie = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
-     le.d.IncludesShadersStore[Ke] || (le.d.IncludesShadersStore[Ke] = ie);
-     const Ae = {
-         name: Ke,
-         shader: ie
- ... (3 more removed lines; see GitHub link above)
+       geometryPixelShader: () => Xt
+     });
+     var Lt = ht(44701),
+       Rt = ht(58229),
+       At = ht(58313);
+     const bt = "mrtFragmentDeclaration",
+       Ut = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     Lt.d.IncludesShadersStore[bt] || (Lt.d.IncludesShadersStore[bt] = Ut);
+     const Gt = {
+       name: bt,
+       shader: Ut
+     };
+     var et = ht(58302),
+       kt = ht(58273),
+       mt = ht(58311),
+       Tt = ht(58078),
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L117` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/685.js#L286) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/685.js#L117)

```diff
-     const Ne = [Me.e, ae.e, Re.c, ne.d, Ye.e, re.b, oe.d, Ae];
+     const lt = [Rt.e, At.d, Gt, et.c, kt.b, mt.c, Tt.d, Ot.b, rt.b, ft.e, Kt.c, it.b, qt.e, ot.c, It.e, Qt.c, Yt.c, Bt.d, Dt.c, Mt.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/686.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/686.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a)

#### 1. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L4-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/686.js#L4-L121) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/686.js#L4)

```diff
-   57709: (ee, Qe, je) => {
+   58166: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimation",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58085: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+ ... (102 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L8-L17` → after: `L125-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L125-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/686.js#L125-L199) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/686.js#L8-L17)

```diff
-     var le = je(44284);
-     const Me = "helperFunctions",
-       ae = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   68315: (ee, Qe, je) => {
+     var Lt = ht(44701);
+     const Rt = "instancesVertex",
+       At = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58148: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "morphTargetsVertex",
+       At = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L19-L24` → after: `L201-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L201-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/686.js#L201-L234) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/686.js#L19-L24)

```diff
-       rgbdDecodePixelShader: () => Ye
-     });
-     var le = je(44284),
-       Me = je(57709);
-     const ae = "rgbdDecodePixelShader",
-       Re = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+       geometryVertexShader: () => lt
+     });
+     var Lt = ht(44701),
+       Rt = ht(58083),
+       At = ht(58085),
+       bt = ht(58130),
+       Ut = ht(58133),
+       Gt = ht(58094);
+     const et = "geometryVertexDeclaration",
+       kt = "uniform mat4 viewProjection;uniform mat4 view;";
+     Lt.d.IncludesShadersStore[et] || (Lt.d.IncludesShadersStore[et] = kt);
+     const mt = {
+       name: et,
+       shader: kt
+     };
+     var Tt = ht(58053);
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L26` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/686.js#L236) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/686.js#L26)

```diff
-     const ne = [Me.d];
+     const jt = [Rt.c, At.c, bt.b, Ut.b, Gt.c, mt, Tt.e, ft, Kt.e, it.b, qt.d, ot.c, It.d, Qt.e, Yt.c, Bt.b, Dt.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/687.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/687.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e)

#### 1. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L4)

```diff
-   57709: (ee, Qe, je) => {
+   58065: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L6)

```diff
-       d: () => Re
+       e: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "helperFunctions",
-       ae = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "defaultUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L17)

```diff
-   68326: (ee, Qe, je) => {
+   58217: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L19)

```diff
-       rgbdEncodePixelShader: () => Ye
+       defaultPixelShader: () => tp
```

#### 6. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L21-L24` → after: `L22-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L22-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L22-L84) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L21-L24)

```diff
-     var le = je(44284),
-       Me = je(57709);
-     const ae = "rgbdEncodePixelShader",
-       Re = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     var Lt = ht(44701),
+       Rt = ht(58221);
+     const At = "defaultFragmentDeclaration",
+       bt = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Lt.d.IncludesShadersStore[At] || (Lt.d.IncludesShadersStore[At] = bt);
+     const Ut = {
+       name: At,
+       shader: bt
+     };
+     var Gt = ht(58053),
+       et = ht(58058),
+       kt = ht(58065),
+       mt = ht(58229),
+       Tt = ht(58231),
+       Ot = ht(58233),
+       rt = ht(58103),
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L26` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/687.js#L86) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/687.js#L26)

```diff
-     const ne = [Me.d];
+     const Jt = [Rt.b, Ut, Gt.e, et.b, kt.e, mt.e, Tt.e, Ot.d, rt.b, ft.d, Kt.d, it.c, qt.b, ot.c, Yt, Bt.d, Dt.b, jt, lt.c, Xt.b, st.b, dt.e, Wt.c, ut.c, Pt.d, gt.e, Ft.b, nt.c, vt.d, Zt.e, wt, xt.b, Ht.e, Vt.e, ct.b, zt.b];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/688.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/688.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee)

#### 1. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L4)

```diff
-   57814: (ee, Qe, je) => {
+   58325: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L6)

```diff
-       b: () => Re
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "bakedVertexAnimation",
-       ae = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragment",
+       At = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L17)

```diff
-   57721: (ee, Qe, je) => {
+   58313: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L19)

```diff
-       b: () => Re
+       d: () => bt
```

#### 6. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L21-L23)

```diff
-     var le = je(44284);
-     const Me = "bakedVertexAnimationDeclaration",
-       ae = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragmentDeclaration",
+       At = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L30)

```diff
-   57713: (ee, Qe, je) => {
+   58363: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L32)

```diff
-       e: () => Re
+       b: () => bt
```

#### 9. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L34-L36)

```diff
-     var le = je(44284);
-     const Me = "bonesDeclaration",
-       ae = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     var Lt = ht(44701);
+     const Rt = "fogFragment",
+       At = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 10. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L43)

```diff
-   57806: (ee, Qe, je) => {
+   58322: (tt, pt, ht) => {
```

#### 11. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L47-L49)

```diff
-     var le = je(44284);
-     const Me = "bonesVertex",
-       ae = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     var Lt = ht(44701);
+     const Rt = "fogFragmentDeclaration",
+       At = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L56)

```diff
-   57840: (ee, Qe, je) => {
+   58078: (tt, pt, ht) => {
```

#### 13. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L58)

```diff
-       c: () => Re
+       d: () => bt
```

#### 14. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L60-L62)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertex",
-       ae = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L69)

```diff
-   57751: (ee, Qe, je) => {
+   58286: (tt, pt, ht) => {
```

#### 16. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L71)

```diff
-       c: () => Re
+       b: () => bt
```

#### 17. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L73-L75)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertexDeclaration",
-       ae = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Lt = ht(44701);
+     const Rt = "imageProcessingDeclaration",
+       At = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L82)

```diff
-   57847: (ee, Qe, je) => {
+   58291: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L84)

```diff
-       e: () => Re
+       b: () => bt
```

#### 20. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L86-L88)

```diff
-     var le = je(44284);
-     const Me = "fogVertex",
-       ae = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "imageProcessingFunctions",
+       At = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L95)

```diff
-   57759: (ee, Qe, je) => {
+   58135: (tt, pt, ht) => {
```

#### 22. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L97)

```diff
-       d: () => Re
+       e: () => bt
```

#### 23. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L99-L101` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L99-L101) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L99-L101)

```diff
-     var le = je(44284);
-     const Me = "fogVertexDeclaration",
-       ae = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "logDepthDeclaration",
+       At = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
```

#### 24. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L108)

```diff
-   57726: (ee, Qe, je) => {
+   58361: (tt, pt, ht) => {
```

#### 25. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L112-L114` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L112-L114) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L112-L114)

```diff
-     var le = je(44284);
-     const Me = "instancesDeclaration",
-       ae = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     var Lt = ht(44701);
+     const Rt = "logDepthFragment",
+       At = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 26. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L121)

```diff
-   57804: (ee, Qe, je) => {
+   58229: (tt, pt, ht) => {
```

#### 27. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L123)

```diff
-       d: () => Re
+       e: () => bt
```

#### 28. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L125-L127` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L125-L127) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L125-L127)

```diff
-     var le = je(44284);
-     const Me = "instancesVertex",
-       ae = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     var Lt = ht(44701);
+     const Rt = "objectIdFunctions",
+       At = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L134)

```diff
-   57860: (ee, Qe, je) => {
+   58231: (tt, pt, ht) => {
```

#### 30. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L138-L140` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/688.js#L138-L141) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/688.js#L138-L140)

```diff
-     var le = je(44284);
-     const Me = "vertexColorMixing",
-       ae = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     var Lt = ht(44701);
+     ht(58229);
+     const Rt = "prePassDeclaration",
+       At = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/689.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/689.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a)

#### 1. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L4)

```diff
-   57726: (ee, Qe, je) => {
+   58325: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L6)

```diff
-       e: () => Re
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "instancesDeclaration",
-       ae = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragment",
+       At = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L17)

```diff
-   57804: (ee, Qe, je) => {
+   58313: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L21-L23)

```diff
-     var le = je(44284);
-     const Me = "instancesVertex",
-       ae = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragmentDeclaration",
+       At = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L30` → after: `L30-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L30-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L30-L95) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L30)

```diff
-   68783: (ee, Qe, je) => {
+   58363: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "fogFragment",
+       At = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58322: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L32` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L97) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L32)

```diff
-       greasedLineVertexShader: () => re
+       skyPixelShader: () => it
```

#### 8. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L34-L38` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L99-L115) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L34-L38)

```diff
-     var le = je(44284),
-       Me = je(57726),
-       ae = je(57804);
-     const Re = "greasedLineVertexShader",
-       ne = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     var Lt = ht(44701),
+       Rt = ht(58313),
+       At = ht(58135),
+       bt = ht(58322),
+       Ut = ht(58078),
+       Gt = ht(58325),
+       et = ht(58361),
+       kt = ht(58363);
+     const mt = "imageProcessingCompatibility",
+       Tt = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     Lt.d.IncludesShadersStore[mt] || (Lt.d.IncludesShadersStore[mt] = Tt);
+     const Ot = {
+         name: mt,
+         shader: Tt
+       },
+       rt = "skyPixelShader",
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L40` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/689.js#L117) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/689.js#L40)

```diff
-     const Ye = [Me.e, ae.d];
+     const Kt = [Rt.d, At.e, bt.b, Ut.d, Gt.c, et.e, kt.b, Ot];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/690.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/690.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421)

#### 1. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L4)

```diff
-   57838: (ee, Qe, je) => {
+   58078: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L6)

```diff
-       c: () => Re
+       d: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "bumpVertex",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L17-L19)

```diff
-   57749: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
+   68562: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       rgbdDecodePixelShader: () => Gt
```

#### 5. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L21-L119` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L21-L24) · [Before (L21-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L21-L119)

```diff
-     var le = je(44284);
-     const Me = "bumpVertexDeclaration",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   68439: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
-     });
-     var le = je(44284);
-     const Me = "harmonicsFunctions",
-       ae = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
- ... (83 more removed lines; see GitHub link above)
+     var Lt = ht(44701),
+       Rt = ht(58078);
+     const At = "rgbdDecodePixelShader",
+       bt = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

#### 6. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L121` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/690.js#L26) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/690.js#L121)

```diff
-     const Xe = [Me.e, ne, Ye.b, re.e, oe.e, Ke.e, ie.e, Ae.d, we.e, fe.e, Ne.b, Pe.e, me.e, pe.e, ce.d, ve.d, Se.c, he.d, Ge.b, Fe.e, ge.d, te.d, Be.e, ze.d, Le.c, Te.d, Ue.b, qe.b, Je.c, We.e, Ce.b, ye.c, Ie.c, He.e, se.e, be.e, de.e];
+     const Ut = [Rt.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/691.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/691.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069)

#### 1. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L4)

```diff
-   57840: (ee, Qe, je) => {
+   58078: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L6)

```diff
-       c: () => Re
+       d: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertex",
-       ae = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L17-L19)

```diff
-   57751: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
+   68572: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       rgbdEncodePixelShader: () => Gt
```

#### 5. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L21-L94)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneVertexDeclaration",
-       ae = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57847: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(44284);
-     const Me = "fogVertex",
-       ae = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Lt = ht(44701),
+       Rt = ht(58078);
+     const At = "rgbdEncodePixelShader",
+       bt = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
```

#### 6. `bundles/bloxd.io/chunks/js/691.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-28f03ec08affa5218e7d5782ce2115edf4c5db3b3fec8d1add86aef607be5069) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/691.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/691.js#L96)

```diff
-     const ie = [Me.c, ae.d, Re.e, ne.c, Ye.e, re.e];
+     const Ut = [Rt.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/692.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/692.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff)

#### 1. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L4)

```diff
-   57840: (ee, Qe, je) => {
+   58166: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L8` → after: `L8-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L8-L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L8)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimation",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58085: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimationDeclaration",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L17` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L69) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L17)

```diff
-   57751: (ee, Qe, je) => {
+   58119: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L19` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L71) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L19)

```diff
-       c: () => Re
+       e: () => bt
```

#### 5. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L21` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L73) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L21)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
```

#### 6. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L30` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L82) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L30)

```diff
-   57847: (ee, Qe, je) => {
+   58205: (tt, pt, ht) => {
```

#### 7. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L32` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L84) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L32)

```diff
-       e: () => Re
+       d: () => bt
```

#### 8. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L34` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L86) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L34)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
```

#### 9. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L43` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L95) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L43)

```diff
-   57759: (ee, Qe, je) => {
+   58121: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L45` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L97) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L45)

```diff
-       d: () => Re
+       b: () => bt
```

#### 11. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L47` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L99) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L47)

```diff
-     var le = je(44284);
+     var Lt = ht(44701);
```

#### 12. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L56` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L108) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L56)

```diff
-   57785: (ee, Qe, je) => {
+   58094: (tt, pt, ht) => {
```

#### 13. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L58` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L110) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L58)

```diff
-       e: () => Re
+       c: () => bt
```

#### 14. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L60-L62` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L112-L114) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L60-L62)

```diff
-     var le = je(44284);
-     const Me = "logDepthDeclaration",
-       ae = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "instancesDeclaration",
+       At = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L69` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L121) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L69)

```diff
-   57867: (ee, Qe, je) => {
+   58150: (tt, pt, ht) => {
```

#### 16. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L71` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L123) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L71)

```diff
-       e: () => Re
+       d: () => bt
```

#### 17. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L73-L75` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L125-L127) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L73-L75)

```diff
-     var le = je(44284);
-     const Me = "logDepthVertex",
-       ae = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "instancesVertex",
+       At = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L82` → after: `L134-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L134-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L134-L147) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L82)

```diff
-   68243: (ee, Qe, je) => {
+   58210: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "vertexColorMixing",
+       At = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58721: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L84` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L149) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L84)

```diff
-       skyVertexShader: () => Ae
+       colorVertexShader: () => qt
```

#### 20. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L86-L94` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L151-L164) · [Before (L86-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L86-L94)

```diff
-     var le = je(44284),
-       Me = je(57785),
-       ae = je(57751),
-       Re = je(57759),
-       ne = je(57840),
-       Ye = je(57867),
-       re = je(57847);
-     const oe = "skyVertexShader",
-       Ke = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     var Lt = ht(44701),
+       Rt = ht(58083),
+       At = ht(58085),
+       bt = ht(58119),
+       Ut = ht(58121),
+       Gt = ht(58094),
+       et = ht(58150),
+       kt = ht(58157),
+       mt = ht(58166),
+       Tt = ht(58203),
+       Ot = ht(58205),
+       rt = ht(58210);
+     const ft = "colorVertexShader",
+       Kt = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/692.js` (Changed code · before: `L96` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ffR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a1435693f4cc20d388defa350c348f322b677a25b911bfa1cb9119a5b231a0ff) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/692.js#L166) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/692.js#L96)

```diff
-     const ie = [Me.e, ae.c, Re.d, ne.c, Ye.e, re.e];
+     const it = [Rt.c, At.c, bt.e, Ut.b, Gt.c, et.d, kt.e, mt.c, Tt.b, Ot.d, rt.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/693.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/693.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c)

#### 1. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L4)

```diff
-   57972: (ee, Qe, je) => {
+   58094: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L6)

```diff
-       b: () => Re
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "bumpFragment",
-       ae = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     var Lt = ht(44701);
+     const Rt = "instancesDeclaration",
+       At = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L17)

```diff
-   57950: (ee, Qe, je) => {
+   58150: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L19)

```diff
-       e: () => Re
+       d: () => bt
```

#### 6. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L21-L24` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L21-L23) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L21-L24)

```diff
-     var le = je(44284);
-     je(57930);
-     const Me = "bumpFragmentFunctions",
-       ae = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     var Lt = ht(44701);
+     const Rt = "instancesVertex",
+       At = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L31-L33` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L30-L32) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L31-L33)

```diff
-   57948: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re
+   69043: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       greasedLineVertexShader: () => et
```

#### 8. `bundles/bloxd.io/chunks/js/693.js` (Changed code · before: `L35-L77` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7389a33b770d65171220dd9c3b6e0f33b5b17851f9d184c6f952cbd54484c24c) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/693.js#L34-L41) · [Before (L35-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/693.js#L35-L77)

```diff
-     var le = je(44284);
-     const Me = "bumpFragmentMainFunctions",
-       ae = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
-     const Re = {
-       name: Me,
-       shader: ae
-     }
-   },
-   57917: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(44284);
-     const Me = "clusteredLightingFunctions",
-       ae = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
- ... (27 more removed lines; see GitHub link above)
+     var Lt = ht(44701),
+       Rt = ht(58094),
+       At = ht(58150);
+     const bt = "greasedLineVertexShader",
+       Ut = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     Lt.d.ShadersStore[bt] || (Lt.d.ShadersStore[bt] = Ut);
+     const Gt = [Rt.c, At.d];
+     for (const kt of Gt) Lt.d.IncludesShadersStore[kt.name] || (Lt.d.IncludesShadersStore[kt.name] = kt.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/694.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/694.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13)

#### 1. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L4)

```diff
-   57968: (ee, Qe, je) => {
+   58195: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L6)

```diff
-       e: () => Re
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L8-L10)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneFragment",
-       ae = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Lt = ht(44701);
+     const Rt = "bumpVertex",
+       At = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L17)

```diff
-   57956: (ee, Qe, je) => {
+   58116: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L21-L23)

```diff
-     var le = je(44284);
-     const Me = "clipPlaneFragmentDeclaration",
-       ae = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Lt = ht(44701);
+     const Rt = "bumpVertexDeclaration",
+       At = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
```

#### 6. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L30)

```diff
-   58005: (ee, Qe, je) => {
+   68702: (tt, pt, ht) => {
```

#### 7. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L32)

```diff
-       d: () => Re
+       b: () => bt
```

#### 8. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L34-L36)

```diff
-     var le = je(44284);
-     const Me = "fogFragment",
-       ae = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Lt = ht(44701);
+     const Rt = "harmonicsFunctions",
+       At = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L43)

```diff
-   57965: (ee, Qe, je) => {
+   68693: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L47-L49)

```diff
-     var le = je(44284);
-     const Me = "fogFragmentDeclaration",
-       ae = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Lt = ht(44701);
+     const Rt = "pbrBRDFFunctions",
+       At = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L56` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L56-L70) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L56)

```diff
-   58346: (ee, Qe, je) => {
+   68687: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "pbrUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68679: (tt, pt, ht) => {
```

#### 12. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L58` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L72) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L58)

```diff
-       colorPixelShader: () => Ke
+       pbrVertexShader: () => ct
```

#### 13. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L60-L66` → after: `L74-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L74-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L74-L119) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L60-L66)

```diff
-     var le = je(44284),
-       Me = je(57956),
-       ae = je(57965),
-       Re = je(57968),
-       ne = je(58005);
-     const Ye = "colorPixelShader",
-       re = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     var Lt = ht(44701),
+       Rt = ht(58044);
+     const At = "pbrVertexDeclaration",
+       bt = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
+     Lt.d.IncludesShadersStore[At] || (Lt.d.IncludesShadersStore[At] = bt);
+     const Ut = {
+       name: At,
+       shader: bt
+     };
+     var Gt = ht(58053),
+       et = ht(58058),
+       kt = ht(68687),
+       mt = ht(58074),
+       Tt = ht(58103),
+       Ot = ht(58078),
+       rt = ht(68693),
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/694.js` (Changed code · before: `L68` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95b25724e0207a6a788023efd4a71566cbe9ec33535d1d12449a94feba8e6d13) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/694.js#L121) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/694.js#L68)

```diff
-     const oe = [Me.e, ae.c, Re.e, ne.d];
+     const Vt = [Rt.d, Ut, Gt.e, et.b, kt.b, mt.d, Tt.b, Ot.d, rt.c, ft.c, Kt.c, it.c, qt.b, ot.e, It.b, Qt.e, Yt.e, Bt.b, Dt.c, Mt.c, Ct.b, jt.b, lt.e, Xt.d, st.c, dt.d, Wt.e, ut.c, Pt.e, gt.c, Ft.d, nt.c, vt.b, Zt.d, yt.d, Nt.d, wt.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/695.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/695.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f)

#### 1. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L4)

```diff
-   58149: (ee, Qe, je) => {
+   58203: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L6)

```diff
-       c: () => Re
+       b: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L8-L11)

```diff
-     var le = je(44284);
-     const Me = "bumpVertex",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     le.d.IncludesShadersStoreWGSL[Me] || (le.d.IncludesShadersStoreWGSL[Me] = ae);
+     var Lt = ht(44701);
+     const Rt = "clipPlaneVertex",
+       At = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 4. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L17)

```diff
-   58062: (ee, Qe, je) => {
+   58119: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L19)

```diff
-       c: () => Re
+       e: () => bt
```

#### 6. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L21-L24)

```diff
-     var le = je(44284);
-     const Me = "bumpVertexDeclaration",
-       ae = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     le.d.IncludesShadersStoreWGSL[Me] || (le.d.IncludesShadersStoreWGSL[Me] = ae);
+     var Lt = ht(44701);
+     const Rt = "clipPlaneVertexDeclaration",
+       At = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 7. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L30)

```diff
-   58029: (ee, Qe, je) => {
+   58205: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L32)

```diff
-       c: () => Re
+       d: () => bt
```

#### 9. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L34-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L34-L37) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L34-L38)

```diff
-     var le = je(44284);
-     je(58022), je(58024);
-     const Me = "defaultUboDeclaration",
-       ae = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     le.d.IncludesShadersStoreWGSL[Me] || (le.d.IncludesShadersStoreWGSL[Me] = ae);
+     var Lt = ht(44701);
+     const Rt = "fogVertex",
+       At = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 10. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L44)

```diff
-   58035: (ee, Qe, je) => {
+   58121: (tt, pt, ht) => {
```

#### 11. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L46)

```diff
-       d: () => Re
+       b: () => bt
```

#### 12. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L48-L51)

```diff
-     var le = je(44284);
-     const Me = "helperFunctions",
-       ae = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     le.d.IncludesShadersStoreWGSL[Me] || (le.d.IncludesShadersStoreWGSL[Me] = ae);
+     var Lt = ht(44701);
+     const Rt = "fogVertexDeclaration",
+       At = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 13. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L57)

```diff
-   58022: (ee, Qe, je) => {
+   58135: (tt, pt, ht) => {
```

#### 14. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L59)

```diff
-       b: () => Re
+       e: () => bt
```

#### 15. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L61-L64` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L60-L63) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L61-L64)

```diff
-     var le = je(44284);
-     const Me = "sceneUboDeclaration",
-       ae = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     le.d.IncludesShadersStoreWGSL[Me] || (le.d.IncludesShadersStoreWGSL[Me] = ae);
+     var Lt = ht(44701);
+     const Rt = "logDepthDeclaration",
+       At = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 16. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L70-L72` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L69-L71) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L70-L72)

```diff
-   58013: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       defaultVertexShaderWGSL: () => Oe
+   58215: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
```

#### 17. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L74-L91` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L73-L76) · [Before (L74-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L74-L91)

```diff
-     var le = je(44284),
-       Me = je(58022),
-       ae = je(58024),
-       Re = je(58029),
-       ne = je(58031),
-       Ye = je(58035),
-       re = je(58039),
-       oe = je(58042),
-       Ke = je(58046),
-       ie = je(58049),
-       Ae = je(58051),
-       we = je(58060),
-       fe = je(58062),
-       Ne = je(58070),
-       Pe = je(58079);
-     const me = "lightVxFragmentDeclaration",
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "logDepthVertex",
+       At = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 18. `bundles/bloxd.io/chunks/js/695.js` (Changed code · before: `L95-L120` → after: `L80-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-39e8a4dddfb5ed0f32113aa9a3e7314ba227b3346303013699ee78e52f42ce9f) · [After (L80-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/695.js#L80-L97) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/695.js#L95-L120)

```diff
-     };
-     var ve = je(58084),
-       Se = je(58087),
-       he = je(58089),
-       Ge = je(58093),
-       Fe = je(58095),
-       ge = je(58104),
-       te = je(58106),
-       Be = je(58109),
-       ze = je(58111),
-       Le = je(58120),
-       Te = je(58129),
-       Ue = je(58137),
-       qe = je(58140),
-       Je = je(58147),
-       We = je(58149),
- ... (10 more removed lines; see GitHub link above)
+     }
+   },
+   68489: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       particlesVertexShader: () => Ot
+     });
+     var Lt = ht(44701),
+       Rt = ht(58119),
+       At = ht(58121),
+       bt = ht(58135),
+       Ut = ht(58203),
+       Gt = ht(58205),
+       et = ht(58215);
+     const kt = "particlesVertexShader",
+       mt = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Lt.d.ShadersStore[kt] || (Lt.d.ShadersStore[kt] = mt);
+ ... (2 more added lines; see GitHub link above)
```
