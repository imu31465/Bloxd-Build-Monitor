# Changed — Bundle Modifications Report (Part 018 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `18 / 83` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L781-L795` → after: `L29578-L29579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29578-L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29578-L29579) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L781-L795)

```diff
-           return xD.json()
-         }(DD);
-         return xD.deleteThrottleMetadata(uD), JD
-       } catch (zD) {
-         const JD = zD;
-         if (! function(DD) {
-             if (!(DD instanceof UD.i) || !DD.customData) return !1;
-             const JD = Number(DD.customData.httpStatus);
-             return 429 === JD || 500 === JD || 503 === JD || 504 === JD
-           }(JD)) {
-           if (xD.deleteThrottleMetadata(uD), pD) return GJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${pD} provided in the "measurementId" field in the local Firebase config. [${null===JD||void 0===JD?void 0:JD.me … [truncated]
-             appId: uD,
-             measurementId: pD
-           };
-           throw zD
+           const iI = II.ziI();
+           null !== iI && void 0 !== iI && (iI.hasRenderTargetTextures && null != iI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(iI) && (this._processedMaterials.push(iI), this._materialsRenderTargets.concatWithNoDuplicate(iI.getRenderTargetTextures())), thi … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L804-L807` → after: `L29582-L29583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29582-L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29582-L29583) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L804-L807)

```diff
-     }
-     class VJ {
-       constructor() {
-         this.listeners = []
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L809-L810` → after: `L29585-L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29585-L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29585-L29586) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L809-L810)

```diff
-       addEventListener(DD) {
-         this.listeners.push(DD)
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L812-L813` → after: `L29588-L29589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29588-L29589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29588-L29589) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((DD => DD()))
+       set blockfreeActiveMeshesAndRenderingGroups(II) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== II && (II && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = II)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L815-L834` → after: `L29591-L30025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29591-L30025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29591-L30025) · [Before (L815-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L815-L834)

```diff
-     }
-     let bJ, TJ;
- 
-     function iJ(DD) {
-       TJ = DD
-     }
- 
-     function mJ(DD) {
-       bJ = DD
-     }
-     async function KJ(DD, JD, FD, kD, sD, xD, dD) {
-       var uD;
-       const pD = CJ(DD);
-       pD.then((JD => {
-         FD[JD.measurementId] = JD.appId, DD.options.measurementId && JD.measurementId !== DD.options.measurementId && GJ.warn(`The measurement ID in the local Firebase config (${DD.options.measurementId}) does not match the measurement ID fetched from the server (${JD.measurement … [truncated]
-       })).catch((DD => GJ.error(DD))), JD.push(pD);
- ... (4 more removed lines; see GitHub link above)
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let II = 0; II < this.activeCameras.length; II++) {
+             const JI = this.activeCameras[II];
+             JI && JI._activeMeshes && JI._activeMeshes.dispose()
+           }
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let II = 0; II < this.textures.length; II++) {
+             const JI = this.textures[II];
+             JI && JI.renderList && JI.freeRenderingGroups()
+           }
+       }
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
+ ... (419 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L836` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30027) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L836)

```diff
-           await (0, UD.fb)()
+           this.y_.notifyObservers(this)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L838-L840` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30029) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L838-L840)

```diff
-           return GJ.warn(LJ.create("indexeddb-unavailable", {
-             errorInfo: null === DD || void 0 === DD ? void 0 : DD.toString()
-           }).message), !1
+           Ii.e.Error("An error occurred while calling onDisposeObservable!", rI)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L842-L855` → after: `L30031-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30031-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30031-L30051) · [Before (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L842-L855)

```diff
-         return !0
-       }().then((DD => DD ? kD.getId() : void 0)), [jD, tD] = await Promise.all([pD, zD]);
-       (function(DD) {
-         const JD = window.document.getElementsByTagName("script");
-         for (const FD of Object.values(JD))
-           if (FD.src && FD.src.includes(rJ) && FD.src.includes(DD)) return FD;
-         return null
-       })(xD) || nJ(xD, jD.measurementId), TJ && (sD("consent", "default", TJ), iJ(void 0)), sD("js", new Date);
-       const eD = null !== (uD = null === dD || void 0 === dD ? void 0 : dD.config) && void 0 !== uD ? uD : {};
-       return eD.origin = "firebase", eD.update = !0, null != tD && (eD.firebase_id = tD), sD("config", jD.measurementId, eD), bJ && (sD("set", bJ), mJ(void 0)), jD.measurementId
-     }
-     class EJ {
-       constructor(DD) {
-         this.app = DD
+         this.detachControl();
+         const JI = this._engine.getInputElement?.();
+         if (JI)
+           for (let mI = 0; mI < this.cameras.length; mI++) this.cameras[mI].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (II => II.dispose(!0))), this._disp … [truncated]
+         const iI = this.cameras;
+         this._disposeList(iI), this._disposeList(this.uC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         let pI = this._engine.scenes.indexOf(this);
+         if (pI > -1 && this._engine.scenes.splice(pI, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, LI.h)(), hI.c._LastCreatedScene === this) {
+           hI.c._LastCreatedScene = null;
+           let II = hI.c.Instances.length - 1;
+           for (; II >= 0;) {
+             const JI = hI.c.Instances[II];
+             if (JI.scenes.length > 0) {
+               hI.c._LastCreatedScene = JI.scenes[this._engine.scenes.length - 1];
+               break
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L857-L858` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30053-L30057) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L857-L858)

```diff
-       _delete() {
-         return delete YJ[this.app.options.appId], Promise.resolve()
+       _disposeList(II, JI) {
+         const iI = II.slice(0);
+         JI = JI ?? (II => II.dispose());
+         for (const pI of iI) JI(pI);
+         II.length = 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L860-L874` → after: `L30059-L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30059-L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30059-L30142) · [Before (L860-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L860-L874)

```diff
-     }
-     let YJ = {},
-       MJ = [];
-     const NJ = {};
-     let aJ, RJ, HJ = "dataLayer",
-       oJ = "gtag",
-       gJ = !1;
- 
-     function vJ(DD) {
-       if (gJ) throw LJ.create("already-initialized");
-       DD.dataLayerName && (HJ = DD.dataLayerName), DD.gtagName && (oJ = DD.gtagName)
-     }
- 
-     function PJ(DD, JD, FD) {
-       ! function() {
+       get pB() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let II = 0; II < this.meshes.length; II++) {
+           const JI = this.meshes[II].geometry;
+           JI && JI.clearCachedData()
+         }
+       }
+       cleanCachedTextureBuffer() {
+         for (const II of this.textures) {
+           II._buffer && (II._buffer = null)
+         }
+       }
+       getWorldExtends(II) {
+         const JI = new uI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+ ... (68 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L876-L911` → after: `L30144-L30148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30144-L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30144-L30148) · [Before (L876-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L876-L911)

```diff
-         if ((0, UD.N)() && DD.push("This is a browser extension environment."), (0, UD.j)() || DD.push("Cookies are not available."), DD.length > 0) {
-           const JD = DD.map(((DD, JD) => `(${JD+1}) ${DD}`)).join(" "),
-             FD = LJ.create("invalid-analytics-context", {
-               errorInfo: JD
-             });
-           GJ.warn(FD.message)
-         }
-       }();
-       const kD = DD.options.appId;
-       if (!kD) throw LJ.create("no-app-id");
-       if (!DD.options.apiKey) {
-         if (!DD.options.measurementId) throw LJ.create("no-api-key");
-         GJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${DD.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
-       }
-       if (null != YJ[kD]) throw LJ.create("already-exists", {
-         id: kD
- ... (20 more removed lines; see GitHub link above)
+         for (const rI in II) {
+           const mI = II[rI];
+           MI.e && MI.e.MatchesQuery(mI, JI) && (!iI || iI(mI)) && pI.push(mI)
+         }
+         return pI
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L913-L943` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30150-L30151) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L913-L943)

```diff
-       YJ[kD] = KJ(DD, MJ, NJ, JD, aJ, HJ, FD);
-       return new EJ(DD)
-     }
- 
-     function lJ() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.O)();
-       DD = (0, UD.I)(DD);
-       const JD = (0, kD.y)(DD, hJ);
-       return JD.isInitialized() ? JD.getImmediate() : OJ(DD)
-     }
- 
-     function OJ(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FD = (0, kD.y)(DD, hJ);
-       if (FD.isInitialized()) {
-         const DD = FD.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getMeshesByTags(II, JI) {
+         return this._getByTags(this.meshes, II, JI)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L945-L963` → after: `L30153-L30249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30153-L30249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30153-L30249) · [Before (L945-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L945-L963)

```diff
-     }
- 
-     function XJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) return DD("set", {
-           screen_name: FD
-         }), Promise.resolve();
-         DD("config", await JD, {
-           update: !0,
-           screen_name: FD
-         })
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
-     }
-     async function wJ(DD) {
-       return DD = (0, UD.I)(DD), async function(DD, JD) {
-         const FD = await JD;
- ... (3 more removed lines; see GitHub link above)
+       getCamerasByTags(II, JI) {
+         return this._getByTags(this.cameras, II, JI)
+       }
+       getLightsByTags(II, JI) {
+         return this._getByTags(this.lights, II, JI)
+       }
+       getMaterialByTags(II, JI) {
+         return this._getByTags(this.materials, II, JI).concat(this._getByTags(this.multiMaterials, II, JI))
+       }
+       getTransformNodesByTags(II, JI) {
+         return this._getByTags(this.transformNodes, II, JI)
+       }
+       setRenderingOrder(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+ ... (81 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L966-L978` → after: `L30252-L30318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30252-L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30252-L30318) · [Before (L966-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L966-L978)

```diff
-       }(RJ, YJ[DD.app.options.appId])
-     }
- 
-     function WJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) return DD("set", {
-           user_id: FD
-         }), Promise.resolve();
-         DD("config", await JD, {
-           update: !0,
-           user_id: FD
-         })
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
+       }
+       getPerfCollector() {
+         throw (0, ZI.j)("performanceViewerSceneExtension")
+       }
+       setActiveCameraByID(II) {
+         return this.setActiveCameraById(II)
+       }
+       getMaterialByID(II) {
+         return this.getMaterialById(II)
+       }
+       getLastMaterialByID(II) {
+         return this.getLastMaterialById(II)
+       }
+       getTextureByUniqueID(II) {
+         return this.getTextureByUniqueId(II)
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L981-L986` → after: `L30323-L30344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30323-L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30323-L30344) · [Before (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L981-L986)

```diff
-     function AJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) {
-           const JD = {};
-           for (const DD of Object.keys(FD)) JD[`user_properties.${DD}`] = FD[DD];
-           return DD("set", JD), Promise.resolve()
+     function wi() {
+       gi || (gi = !0, (0, Ji.g)("BABYLON.Scene", Ei))
+     }(BI = Ei.prototype).sortActiveAnimatables ?? (BI.sortActiveAnimatables = (0, ZI.g)("Scene", "sortActiveAnimatables")), (IJ = Ei.prototype).beginWeightedAnimation ?? (IJ.beginWeightedAnimation = (0, ZI.g)("Scene", "beginWeightedAnimation")), (JJ = Ei.prototype).beginAnimation … [truncated]
+   },
+   43805: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI,
+       d: () => rI
+     });
+     class pI {}
+     pI.NAME_EFFECTLAYER = "EffectLayer", pI.NAME_LAYER = "Layer", pI.NAME_LENSFLARESYSTEM = "LensFlareSystem", pI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", pI.NAME_PARTICLESYSTEM = "ParticleSystem", pI.NAME_GAMEPAD = "Gamepad", pI.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class rI extends Array {
+       constructor(II) {
+         super(...II)
+       }
+       static Create() {
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L988-L990` → after: `L30346-L30349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30346-L30349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30346-L30349) · [Before (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L988-L990)

```diff
-         DD("config", await JD, {
-           update: !0,
-           user_properties: FD
+         this.splice(rI, 0, {
+           index: II,
+           component: JI,
+           action: iI.bind(JI)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L992` → after: `L30351-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30351-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30351-L30354) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L992)

```diff
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
+       }
+       clear() {
+         this.length = 0
+       }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L999` → after: `L30365-L30388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30365-L30388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30365-L30388) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L995-L999)

```diff
-     function DF(DD, JD) {
-       DD = (0, UD.I)(DD), async function(DD, JD) {
-         const FD = await DD;
-         window[`ga-disable-${FD}`] = !JD
-       }(YJ[DD.app.options.appId], JD).catch((DD => GJ.error(DD)))
+     function pI(II, JI, iI, pI, rI, mI) {
+       function EI(II) {
+         if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
+         return II
+       }
+       for (var gI, wI = pI.kind, MI = "getter" === wI ? "get" : "setter" === wI ? "set" : "value", uI = !JI && II ? pI.static ? II : II.prototype : null, xI = JI || (uI ? Object.getOwnPropertyDescriptor(uI, pI.name) : {}), kI = !1, eI = iI.length - 1; eI >= 0; eI--) {
+         var PI = {};
+         for (var DI in pI) PI[DI] = "access" === DI ? {} : pI[DI];
+         for (var DI in pI.access) PI.access[DI] = pI.access[DI];
+         PI.addInitializer = function(II) {
+           if (kI) throw new TypeError("Cannot add initializers after decoration has completed");
+           mI.push(EI(II || null))
+         };
+         var LI = (0, iI[eI])("accessor" === wI ? {
+           get: xI.get,
+           set: xI.set
+ ... (8 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1002-L1003` → after: `L30391-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30391-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30391-L30393) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L1002-L1003)

```diff
-     function JF(DD) {
-       RJ ? RJ("set", DD) : mJ(DD)
+     function rI(II, JI, iI) {
+       for (var pI = arguments.length > 2, rI = 0; rI < JI.length; rI++) iI = pI ? JI[rI].call(II, iI) : JI[rI].call(II);
+       return pI ? iI : void 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1007-L1015` → after: `L30399-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30399-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30399-L30401) · [Before (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L1007-L1015)

```diff
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD, sD) {
-         if (sD && sD.global) DD("event", FD, kD);
-         else {
-           const sD = await JD;
-           DD("event", FD, Object.assign(Object.assign({}, kD), {
-             send_to: sD
-           }))
-         }
-       }(RJ, YJ[DD.app.options.appId], JD, FD, kD).catch((DD => GJ.error(DD)))
+       if ("a" === iI && !pI) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof JI ? II !== JI || !pI : !JI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === iI ? pI : "a" === iI ? pI.call(II) : pI ? pI.value : JI.get(II)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1018-L1039` → after: `L30404-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30404-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L30404-L30410) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L1018-L1039)

```diff
-     function kF(DD) {
-       RJ ? RJ("consent", "update", DD) : iJ(DD)
-     }
-     const sF = "@firebase/analytics",
-       UF = "0.10.0";
-     (0, kD.z)(new xD.e(hJ, ((DD, JD) => {
-       let {
-         options: FD
-       } = JD;
-       return PJ(DD.getProvider("app").getImmediate(), DD.getProvider("installations-internal").getImmediate(), FD)
-     }), "PUBLIC")), (0, kD.z)(new xD.e("analytics-internal", (function(DD) {
-       try {
-         const JD = DD.getProvider(hJ).getImmediate();
-         return {
-           logEvent: (DD, FD, kD) => FF(JD, DD, FD, kD)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function EI(II, JI, iI, pI, rI) {
+       if ("m" === pI) throw new TypeError("Private method is not writable");
+       if ("a" === pI && !rI) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof JI ? II !== JI || !rI : !JI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === pI ? rI.call(II, iI) : rI ? rI.value = iI : JI.set(II, iI), iI
+     }
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L3005` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L51) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L5-L3005)

```diff
-     43802: (DD, JD, FD) => {
-         FD.r(JD), FD.d(JD, {
-           ActionCodeOperation: () => tD,
-           ActionCodeURL: () => wJ,
-           AuthCredential: () => NJ,
-           AuthErrorCodes: () => GD,
-           EmailAuthCredential: () => PJ,
-           EmailAuthProvider: () => AJ,
-           FacebookAuthProvider: () => kF,
-           FactorId: () => uD,
-           GithubAuthProvider: () => UF,
-           GoogleAuthProvider: () => sF,
-           OAuthCredential: () => OJ,
-           OAuthProvider: () => FF,
-           OperationType: () => jD,
-           PhoneAuthCredential: () => XJ,
- ... (2985 more removed lines; see GitHub link above)
+   43857: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => CI
+     });
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43596),
+       EI = iI(43861),
+       gI = iI(43907),
+       wI = iI(43816),
+       MI = iI(43740);
+     let uI = (() => {
+       var II;
+       let JI, iI, EI, gI, uI, xI, kI, eI, PI, DI, LI, XI = [],
+         HI = [],
+         qI = [],
+ ... (32 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3007-L3014` → after: `L53-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L53-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L53-L76) · [Before (L3007-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3007-L3014)

```diff
-               }, this.handlers.add(UD), kD.port1.addEventListener("message", UD.Ut), this.target.postMessage({
-                 eventType: DD,
-                 eventId: uD,
-                 data: JD
-               }, [kD.port2])
-             })).finally((() => {
-               UD && this.removeMessageHandler(UD)
-             }))
+               } else if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(i … [truncated]
+               const JI = this._keys.indexOf(iI.keyCode);
+               JI >= 0 && this._keys.splice(JI, 1), II || iI.preventDefault()
+             }
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const II = this.camera,
+               JI = II.movement.input,
+               iI = JI.getEntry("keyboard", "translate"),
+               pI = JI.getEntry("keyboard", "rotate"),
+               rI = pI?.sensitivity ?? 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3017-L3040` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L79-L80) · [Before (L3017-L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3017-L3040)

```diff
- 
-         function ck() {
-           return window
-         }
- 
-         function Ck() {
-           return "undefined" !== typeof ck().WorkerGlobalScope && "function" === typeof ck().importScripts
-         }
-         const Zk = "firebaseLocalStorageDb",
-           Vk = "firebaseLocalStorage",
-           bk = "fbase_key";
-         class Tk {
-           constructor(DD) {
-             this.request = DD
-           }
-           toPromise() {
- ... (8 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3042-L3044` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L82-L83) · [Before (L3042-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3042-L3044)

```diff
- 
-         function ik(DD, JD) {
-           return DD.transaction([Vk], JD ? "readwrite" : "readonly").objectStore(Vk)
+         _onLostFocus() {
+           this._keys.length = 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3046-L3076` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L85-L86) · [Before (L3046-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3046-L3076)

```diff
- 
-         function mk() {
-           const DD = indexedDB.open(Zk, 1);
-           return new Promise(((JD, FD) => {
-             DD.addEventListener("error", (() => {
-               FD(DD.error)
-             })), DD.addEventListener("upgradeneeded", (() => {
-               const JD = DD.result;
-               try {
-                 JD.createObjectStore(Vk, {
-                   keyPath: bk
-                 })
-               } catch (kD) {
-                 FD(kD)
-               }
-             })), DD.addEventListener("success", (async () => {
- ... (15 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "keyboard"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3078-L3081` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L88-L90) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3078-L3081)

```diff
- 
-         function Ek(DD, JD) {
-           const FD = ik(DD, !0).delete(JD);
-           return new Tk(FD).toPromise()
+         _getLocalRotation() {
+           const II = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * II
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3083-L3097` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L92-L103) · [Before (L3083-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3083-L3097)

```diff
-         class Yk {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await mk()), this.db
-           }
-           async _withRetries(DD) {
-             let JD = 0;
-             for (;;) try {
-               const JD = await this._openDb();
-               return await DD(JD)
-             } catch (FD) {
-               if (JD++ > 3) throw FD;
-               this.db && (this.db.close(), this.db = void 0)
+       }, (() => {
+         const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], eI = [(0, rI.L)()], PI = [(0, rI.L)()], DI = [(0, rI.L)()], LI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysUp" in II,
+             get: II => II.keysUp,
+             set: (II, JI) => {
+               II.keysUp = JI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3099-L3145` → after: `L105-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L105-L116) · [Before (L3099-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3099-L3145)

```diff
-           }
-           async initializeServiceWorkerMessaging() {
-             return Ck() ? this.initializeReceiver() : this.initializeSender()
-           }
-           async initializeReceiver() {
-             this.receiver = nk._getInstance(Ck() ? self : null), this.receiver._subscribe("keyChanged", (async (DD, JD) => ({
-               keyProcessed: (await this._poll()).includes(JD.key)
-             }))), this.receiver._subscribe("ping", (async (DD, JD) => ["keyChanged"]))
-           }
-           async initializeSender() {
-             var DD, JD;
-             if (this.activeServiceWorker = await async function() {
-                 if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
-                 try {
-                   return (await navigator.serviceWorker.ready).active
-                 } catch (DD) {
- ... (31 more removed lines; see GitHub link above)
+           },
+           metadata: mI
+         }, XI, HI), (0, pI.g)(null, null, iI, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysUpward" in II,
+             get: II => II.keysUpward,
+             set: (II, JI) => {
+               II.keysUpward = JI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3147-L3254` → after: `L118-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L118-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L118-L289) · [Before (L3147-L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3147-L3254)

```diff
-           }
-           async _set(DD, JD) {
-             return this._withPendingWrite((async () => (await this._withRetries((FD => Kk(FD, DD, JD))), this.localCache[DD] = JD, this.notifyServiceWorker(DD))))
-           }
-           async _get(DD) {
-             const JD = await this._withRetries((JD => async function(DD, JD) {
-               const FD = ik(DD, !1).get(JD),
-                 kD = await new Tk(FD).toPromise();
-               return void 0 === kD ? null : kD.value
-             }(JD, DD)));
-             return this.localCache[DD] = JD, JD
-           }
-           async _remove(DD) {
-             return this._withPendingWrite((async () => (await this._withRetries((JD => Ek(JD, DD))), delete this.localCache[DD], this.notifyServiceWorker(DD))))
-           }
-           async _poll() {
- ... (92 more removed lines; see GitHub link above)
+           },
+           metadata: mI
+         }, qI, hI), (0, pI.g)(null, null, EI, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysDown" in II,
+             get: II => II.keysDown,
+             set: (II, JI) => {
+               II.keysDown = JI
+             }
+           },
+           metadata: mI
+         }, ZI, KI), (0, pI.g)(null, null, gI, {
+ ... (156 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3256-L3341` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L291-L304) · [Before (L3256-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3256-L3341)

```diff
-               this.timerId = window.setTimeout((() => {
-                 if (this.timerId = null, this.responseToken = null, JD) try {
-                   JD()
-                 } catch (FD) {}
-                 this.isVisible && this.execute()
-               }), 6e4)
-             }), 500))
-           }
-           checkIfDeleted() {
-             if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
-           }
-         }
-         const Hk = CJ("rcb"),
-           gk = new iD(3e4, 6e4);
-         class vk {
-           constructor() {
- ... (70 more removed lines; see GitHub link above)
+               this._currentActiveButton = -1, this._previousPosition = null, II || rI.preventDefault(), this._activePointerId = -1
+             } else if (pI.type === kI.b.POINTERMOVE && (this._activePointerId === rI.pointerId || !mI))
+               if (JI.isPointerLock && this._onMouseMove) this._onMouseMove(pI.event);
+               else if (this._previousPosition) {
+               const JI = this.camera._calculateHandednessMultiplier(),
+                 iI = (rI.clientX - this._previousPosition.x) * JI,
+                 pI = (rI.clientY - this._previousPosition.y) * JI;
+               this._allowCameraRotation && this._applyPointerRotation(iI, pI), this.onPointerMovedObservable.notifyObservers({
+                 offsetX: iI,
+                 offsetY: pI
+               }), this._previousPosition = {
+                 x: rI.clientX,
+                 y: rI.clientY
+               }, II || rI.preventDefault()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3343-L3364` → after: `L306-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L306-L319) · [Before (L3343-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3343-L3364)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((DD => {
-               throw this.renderPromise = null, DD
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((DD => {
-               this.container.removeChild(DD)
-             }))
-           }
-           validateStartingState() {
-             cD(!this.parameters.sitekey, this.auth, "argument-error"), cD(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cD("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(DD) {
- ... (6 more removed lines; see GitHub link above)
+           }), this._onMouseMove = iI => {
+             if (!JI.isPointerLock) return;
+             const pI = this.camera._calculateHandednessMultiplier();
+             this._applyPointerRotation(iI.movementX * pI, iI.movementY * pI), this._previousPosition = null, II || iI.preventDefault()
+           }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), iI && (this._contextMenuBind = II => this.onContextMenu(II), iI.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+         }
+         onContextMenu(II) {
+           II.preventDefault()
+         }
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const II = this.camera.DH().getInputElement();
+               II && II.removeEventListener("contextmenu", this._contextMenuBind)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3366-L3377` → after: `L321-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L321-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L321-L342) · [Before (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3366-L3377)

```diff
-           }
-           assertNotDestroyed() {
-             cD(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let DD = this.container;
-               if (!this.isInvisible) {
-                 const JD = document.createElement("div");
-                 DD.appendChild(JD), DD = JD
-               }
-               this.widgetId = this.getAssertedRecaptcha().render(DD, this.parameters)
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
+           }
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3379-L3406` → after: `L344-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L344-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L344-L546) · [Before (L3379-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3379-L3406)

```diff
-             return this.widgetId
-           }
-           async init() {
-             cD(bD() && !Ck(), this.auth, "internal-error"), await
-             function() {
-               let DD = null;
-               return new Promise((JD => {
-                 "complete" !== document.readyState ? (DD = () => JD(), window.addEventListener("load", DD)) : JD()
-               })).catch((JD => {
-                 throw DD && window.removeEventListener("load", DD), JD
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const DD = await async function(DD) {
-               return (await ND(DD, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             cD(DD, this.auth, "internal-error"), this.parameters.sitekey = DD
- ... (12 more removed lines; see GitHub link above)
+           },
+           metadata: MI
+         }, mI, EI), (0, pI.g)(null, null, iI, {
+           kind: "field",
+           name: "angularSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "angularSensibility" in II,
+             get: II => II.angularSensibility,
+             set: (II, JI) => {
+               II.angularSensibility = JI
+             }
+           },
+           metadata: MI
+         }, gI, wI), MI && Object.defineProperty(II, Symbol.metadata, {
+ ... (187 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3408-L3458` → after: `L548-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L548-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L548-L702) · [Before (L3408-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3408-L3458)

```diff
-         }
-         async function wk(DD, JD, FD) {
-           const sD = iJ(DD),
-             UD = await Ds(sD, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => fF(sD, DD)))
-         }
-         async function Wk(DD, JD, FD) {
-           const sD = (0, kD.I)(DD);
-           await BF(!1, sD, "phone");
-           const UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => nF(sD, DD)))
-         }
-         async function Ak(DD, JD, FD) {
-           const sD = (0, kD.I)(DD),
-             UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => qF(sD, DD)))
- ... (35 more removed lines; see GitHub link above)
+           switch (iI) {
+             case 0:
+               pI.set(II, 0, 0);
+               break;
+             case 1:
+               pI.set(0, II, 0);
+               break;
+             case 2:
+               pI.set(0, 0, II)
+           }
+         }
+       }, (() => {
+         const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], MI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], (0, pI.g)(II, null, JI, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+ ... (139 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3460-L3461` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L704-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L704-L713) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3460-L3461)

```diff
-                 });
-                 return xD.phoneResponseInfo.sessionInfo
+                 } else if (iI.type === kI.b.POINTERUP) {
+                 II || pI.preventDefault();
+                 const iI = this._pointerPressed.indexOf(pI.pointerId);
+                 if (-1 === iI) return;
+                 if (this._pointerPressed.splice(iI, 1), 0 != iI) return;
+                 JI = null, this._offsetX = null, this._offsetY = null
+               } else if (iI.type === kI.b.POINTERMOVE) {
+                 if (II || pI.preventDefault(), !JI) return;
+                 if (0 != this._pointerPressed.indexOf(pI.pointerId)) return;
+                 this._offsetX = pI.clientX - JI.x, this._offsetY = -(pI.clientY - JI.y)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3463-L3493` → after: `L715-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L715-L717) · [Before (L3463-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3463-L3493)

```diff
-             } {
-               const {
-                 sessionInfo: JD
-               } = await async function(DD, JD) {
-                 return ND(DD, "POST", "/v1/accounts:sendVerificationCode", MD(DD, JD))
-               }(DD, {
-                 phoneNumber: UD.phoneNumber,
-                 recaptchaToken: sD
-               });
-               return JD
-             }
-           } finally {
-             FD._reset()
-           }
-         }
-         async function Fs(DD, JD) {
- ... (15 more removed lines; see GitHub link above)
+             }), this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), this._onLostFocus) {
+             const II = this.camera.DH().getInputElement();
+             II && II.addEventListener("blur", this._onLostFocus)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3545-L3600` → after: `L720-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L720-L724) · [Before (L3545-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3545-L3600)

```diff
- 
-         function ds(DD) {
-           const {
-             auth: JD,
-             user: FD
-           } = DD;
-           return cD(FD, JD, "internal-error"), LF(FD, new Us(DD), DD.bypassAuthState)
-         }
-         async function us(DD) {
-           const {
-             auth: JD,
-             user: FD
-           } = DD;
-           return cD(FD, JD, "internal-error"), GF(FD, new Us(DD), DD.bypassAuthState)
-         }
-         class ps {
- ... (40 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const II = this.camera.DH().getInputElement();
+               II && II.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3602-L3618` → after: `L726-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L726-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L726-L766) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3602-L3618)

```diff
-           }
-           onError(DD) {
-             this.reject(DD)
-           }
-           getIdpTask(DD) {
-             switch (DD) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return xs;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return us;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return ds;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const II = this.camera,
+             JI = II.movement.input,
+             iI = JI.getEntry("touch", "rotate"),
+             pI = JI.getEntry("touch", "translate"),
+             rI = II._calculateHandednessMultiplier(),
+             EI = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (iI) {
+             const JI = iI.sensitivity ?? 1 / this.touchAngularSensibility;
+             II.cameraRotation.y = this._offsetX * rI * JI, EI && (II.cameraRotation.x = -this._offsetY * rI * JI)
+           }
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3621-L3667` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L922) · [Before (L3621-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3621-L3667)

```diff
-           resolve(DD) {
-             ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(DD), this.unregisterAndCleanUp()
-           }
-           reject(DD) {
-             ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(DD), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const zs = new iD(2e3, 1e4);
-         async function ts(DD, JD, FD) {
-           const kD = iJ(DD);
-           qD(DD, JD, DF);
-           const sD = ss(kD, FD);
-           return new hs(kD, "signInViaPopup", JD, sD).executeNotNull()
- ... (31 more removed lines; see GitHub link above)
+           constructor(II, JI, iI) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3669-L3672` → after: `L924-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L924-L927) · [Before (L3669-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3669-L3672)

```diff
-             return (null === (DD = this.authWindow) || void 0 === DD ? void 0 : DD.associatedEvent) || null
-           }
-           cancel() {
-             this.reject(fD(this.auth, "cancelled-popup-request"))
+             super(II, JI, iI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), rI = this, this.ellipsoid = (0, pI.i)(this, xI, new mI.v(.5, 1, .5)), this.ellipsoidOffset = ((0, pI.i)(this, kI), (0, pI.i)(this, eI, new mI.v(0, 0, 0))), this.checkCollisions = (( … [truncated]
+               let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               rI._newPosition.WU(JI), rI._newPosition.subtractToRef(rI._oldPosition, rI._diffPosition), rI._diffPosition.length() > cI.d.CollisionsEpsilon && (rI.position.addToRef(rI._diffPosition, rI._deferredPositionUpdate), rI._deferOnly ? rI._deferredUpdated = !0 : rI.positio … [truncated]
+             }, this.inputs = new yI(this), this.inputs.addKeyboard().addMouse()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3674-L3675` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L929-L930) · [Before (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3674-L3675)

```diff
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, hs.currentPopupAction = null
+           attachControl(II, JI) {
+             JI = MI.c.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JI)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3677-L3684` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L932-L933) · [Before (L3677-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3677-L3684)

```diff
-           pollUserCancellation() {
-             const DD = () => {
-               var JD, FD;
-               (null === (FD = null === (JD = this.authWindow) || void 0 === JD ? void 0 : JD.window) || void 0 === FD ? void 0 : FD.closed) ? this.pollId = window.setTimeout((() => {
-                 this.pollId = null, this.reject(fD(this.auth, "popup-closed-by-user"))
-               }), 8e3): this.pollId = window.setTimeout(DD, zs.get())
-             };
-             DD()
+           detachControl() {
+             this.inputs.detachElement(), this.cameraDirection = new mI.v(0, 0, 0), this.cameraRotation = new mI.t(0, 0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3686-L3692` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L935-L936) · [Before (L3686-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3686-L3692)

```diff
-         }
-         hs.currentPopupAction = null;
-         const rs = "pendingRedirect",
-           Gs = new Map;
-         class Bs extends ps {
-           constructor(DD, JD) {
-             super(DD, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], JD, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
+           get collisionMask() {
+             return this._collisionMask
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3694-L3711` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L938-L939) · [Before (L3694-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3694-L3711)

```diff
-           async execute() {
-             let DD = Gs.get(this.auth._key());
-             if (!DD) {
-               try {
-                 const JD = await async function(DD, JD) {
-                   const FD = ns(JD),
-                     kD = fs(DD);
-                   if (!await kD._isAvailable()) return !1;
-                   const sD = "true" === await kD._get(FD);
-                   return await kD._remove(FD), sD
-                 }(this.resolver, this.auth) ? await super.execute() : null;
-                 DD = () => Promise.resolve(JD)
-               } catch (JD) {
-                 DD = () => Promise.reject(JD)
-               }
-               Gs.set(this.auth._key(), DD)
- ... (2 more removed lines; see GitHub link above)
+           set collisionMask(II) {
+             this._collisionMask = isNaN(II) ? -1 : II
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3713-L3719` → after: `L941-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L941-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L941-L981) · [Before (L3713-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3713-L3719)

```diff
-           async onAuthEvent(DD) {
-             if ("signInViaRedirect" === DD.type) return super.onAuthEvent(DD);
-             if ("unknown" !== DD.type) {
-               if (DD.eventId) {
-                 const JD = await this.auth._redirectUserForId(DD.eventId);
-                 if (JD) return this.user = JD, super.onAuthEvent(DD);
-                 this.resolve(null)
+           _collideWithWorld(II) {
+             let JI;
+             JI = this.parent ? mI.v.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JI.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const iI = this.k_().collisionCoordinator;
+             this._collider || (this._collider = iI.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
+             let pI = II;
+             this.applyGravity && (pI = II.add(this.k_().gravity)), iI.getNewPosition(this._oldPosition, pI, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+           }
+           _checkInputs() {
+             this._localDirection || (this._localDirection = mI.v.Zero(), this._transformedDirection = mI.v.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           }
+           set needMoveForGravity(II) {
+             this._needMoveForGravity = II
+           }
+           get needMoveForGravity() {
+             return this._needMoveForGravity
+ ... (25 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3721-L3811` → after: `L983-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L983-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L983-L994) · [Before (L3721-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3721-L3811)

```diff
-             } else this.resolve(null)
-           }
-           async onExecution() {}
-           cleanUp() {}
-         }
-         async function Ls(DD, JD) {
-           return fs(DD)._set(ns(JD), "true")
-         }
- 
-         function Ss(DD, JD) {
-           Gs.set(DD._key(), JD)
-         }
- 
-         function fs(DD) {
-           return UJ(DD._redirectPersistence)
-         }
- ... (75 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, xI, kI), (0, pI.g)(null, null, iI, {
+             kind: "field",
+             name: "ellipsoidOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "ellipsoidOffset" in II,
+               get: II => II.ellipsoidOffset,
+               set: (II, JI) => {
+                 II.ellipsoidOffset = JI
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3813-L3900` → after: `L996-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L996-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L996-L1007) · [Before (L3813-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3813-L3900)

```diff
-             }(DD) || (this.hasHandledPotentialRedirect = !0, JD || (this.queuedRedirectEvent = DD, JD = !0)), JD
-           }
-           sendToConsumer(DD, JD) {
-             var FD;
-             if (DD.error && !is(DD)) {
-               const kD = (null === (FD = DD.error.code) || void 0 === FD ? void 0 : FD.split("auth/")[1]) || "internal-error";
-               JD.onError(fD(this.auth, kD))
-             } else JD.onAuthEvent(DD)
-           }
-           isEventForConsumer(DD, JD) {
-             const FD = null === JD.eventId || !!DD.eventId && DD.eventId === JD.eventId;
-             return JD.filter.includes(DD.type) && FD
-           }
-           hasEventBeenHandled(DD) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ts(DD))
-           }
- ... (72 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, eI, PI), (0, pI.g)(null, null, gI, {
+             kind: "field",
+             name: "checkCollisions",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "checkCollisions" in II,
+               get: II => II.checkCollisions,
+               set: (II, JI) => {
+                 II.checkCollisions = JI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3902-L3910` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L1009-L1020) · [Before (L3902-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3902-L3910)

```diff
-               if (null === (sD = null === (kD = ck().gapi) || void 0 === kD ? void 0 : kD.iframes) || void 0 === sD ? void 0 : sD.Iframe) JD(gapi.iframes.getContext());
-               else {
-                 if (!(null === (UD = ck().gapi) || void 0 === UD ? void 0 : UD.load)) {
-                   const JD = CJ("iframefcb");
-                   return ck()[JD] = () => {
-                     gapi.load ? xD() : FD(fD(DD, "network-request-failed"))
-                   }, cJ(`https://apis.google.com/js/api.js?onload=${JD}`).catch((DD => FD(DD)))
-                 }
-                 xD()
+             },
+             metadata: mI
+           }, DI, LI), (0, pI.g)(null, null, wI, {
+             kind: "field",
+             name: "applyGravity",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "applyGravity" in II,
+               get: II => II.applyGravity,
+               set: (II, JI) => {
+                 II.applyGravity = JI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3925-L3926` → after: `L1023-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1023-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L1023-L1266) · [Before (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3925-L3926)

```diff
-             "aria-hidden": "true",
-             tabindex: "-1"
+             metadata: mI
+           }, XI, HI), mI && Object.defineProperty(II, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: mI
+           })
+         })(), II
+       })(),
+       FI = !1;
+     FI || (FI = !0, (0, nI.g)("BABYLON.FreeCamera", CI))
+   },
+   44070: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => ZI,
+       g: () => cI
+ ... (228 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3928-L3947` → after: `L1268-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1268-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L1268-L1488) · [Before (L3928-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3928-L3947)

```diff
-           gs = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function vs(DD) {
-           const JD = DD.config;
-           cD(JD.authDomain, DD, "auth-domain-config-required");
-           const FD = JD.emulator ? mD(JD, "emulator/auth/iframe") : `https://${DD.config.authDomain}/__/auth/iframe`,
-             UD = {
-               apiKey: JD.apiKey,
-               appName: DD.name,
-               v: sD.e
-             },
-             xD = gs.get(DD.config.apiHost);
- ... (4 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, EI), pI ? iI.setEffect(FI, CI, this._materialContext) : yI && yI.setEffect(FI, CI), this._onEffectCreatedObservable && (LI.effect = FI, LI.subMesh = iI ?? II?.gC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(LI))), yI._wasPreviouslyUsingInstances = !!JI,  … [truncated]
+       }
+       bindOnlyWorldMatrix(II, JI) {
+         const iI = JI ?? this.getEffect();
+         if (!iI) return;
+         const pI = this._options.uniforms; - 1 !== pI.indexOf("world") && iI.setMatrix("world", II);
+         const rI = this.k_(); - 1 !== pI.indexOf("worldView") && (II.multiplyToRef(rI.getViewMatrix(), this._cachedWorldViewMatrix), iI.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== pI.indexOf("worldViewProjection") && (II.multiplyToRef(rI.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(II, JI, iI) {
+         this.bind(II, JI, iI._drawWrapperOverride?.effect, iI)
+       }
+       bind(II, JI, iI, pI) {
+         const rI = pI && this._storeEffectOnSubMeshes,
+           mI = iI ?? (rI ? pI.effect : this.getEffect());
+ ... (205 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3949-L3952` → after: `L1490-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1490-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L1490-L1495) · [Before (L3949-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3949-L3952)

```diff
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
+           attributes: [rI.l.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3954-L4026` → after: `L1497-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1497-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/341.js#L1497-L1589) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/341.js#L3954-L4026)

```diff
-         class ls {
-           constructor(DD) {
-             this.window = DD, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (DD) {}
-           }
-         }
- 
-         function Os(DD, JD, FD) {
-           let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const xD = Math.max((window.screen.availHeight - UD) / 2, 0).toString(),
-             dD = Math.max((window.screen.availWidth - sD) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         if (this.useVertexAlpha ? wI.defines.push("#define VERTEXALPHA") : wI.needAlphaBlending = !1, this.useVertexColor ? (wI.defines.push("#define VERTEXCOLOR"), wI.attributes.push(rI.l.ColorKind)) : (wI.uniforms.push("color"), this._color4 = new pI.e), gI) this.material = gI;
+         else {
+           this.k_().DH().isWebGPU && !ZI.ForceGLSL && (this._shaderLanguage = 1), wI.shaderLanguage = this._shaderLanguage, wI.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([iI.e(404).then((() => iI(57114))), iI.e(407).then((() => iI(57116)))]) : await Promise.all([iI.e(394).then((() => iI(57120))), iI.e(397).then((() => iI(57128)))])
+           };
+           const II = new XI("colorShader", this.k_(), "color", wI, !1);
+           II.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(II)
+         }
+       }
+       getClassName() {
+         return "LinesMesh"
+       }
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
+       }
+       set material(II) {
+ ... (77 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L4)

```diff
-   43811: (DD, JD, FD) => {
+   44102: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => jD,
-       hashEmailForVenatus: () => zD,
-       normaliseEmailForVenatus: () => pD,
-       startVenatusHashedEmailId: () => tD
+       default: () => Si
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L12) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     var kD = FD(1055),
-       sD = FD(1158),
-       UD = FD(1710),
-       xD = FD(5965),
-       dD = FD(22),
-       uD = FD(1393);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI);
+     const EI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       gI = 3e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L19-L21` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L15) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L19-L21)

```diff
-       const JD = DD.trim().toLowerCase(),
-         FD = JD.lastIndexOf("@");
-       return "gmail.com" !== JD.slice(FD + 1) ? JD : `${JD.slice(0,FD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       return II.down && II.inPlay && !II.bound
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L23-L25` → after: `L17-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L17-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L17-L710) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L23-L25)

```diff
-     async function zD(DD) {
-       const JD = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(pD(DD)));
-       return (0, xD.g)(new Uint8Array(JD))
+ 
+     function MI(II, JI) {
+       let iI = 0,
+         pI = II.length;
+       for (; iI < pI;) {
+         const rI = iI + pI >> 1;
+         II[rI].atMs <= JI ? iI = rI + 1 : pI = rI
+       }
+       return iI - 1
+     }
+ 
+     function uI(II) {
+       let {
+         code: JI,
+         unbound: iI
+       } = II;
+ ... (678 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L28-L29` → after: `L713-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L713-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L713-L814) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L28-L29)

```diff
-       constructor(DD, JD, FD) {
-         this.firebaseSdk = DD, this.setHashedEmail = JD, this.clearHashedEmail = FD, this.sentHash = null, this.latestUpdate = 0
+       constructor(II, JI, iI, pI) {
+         let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : iJ;
+         this.load = JI, this.onLoaded = iI, this.onFailed = pI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = EJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, JI) => II.startMs - JI.startMs)).map((II => ({
+           chunk: II,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new rJ(rI, "telemetry URLs", mI, EI), this.urls.reset(MJ(II))
+       }
+       get telemetry() {
+         return this.merged
+       }
+       get hiddenRanges() {
+         return this.hidden
+ ... (86 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L31-L35` → after: `L816-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L816-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L816-L838) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L31-L35)

```diff
-       async onLogin(DD) {
-         const JD = ++this.latestUpdate,
-           FD = (0, kD.g)(sD.i, DD) ? await this.emailOf(DD) : null,
-           UD = null === FD ? null : await zD(FD);
-         JD === this.latestUpdate && UD !== this.sentHash && (this.sentHash = UD, null === UD ? this.clearHashedEmail() : this.setHashedEmail(UD))
+     }
+ 
+     function EJ(II) {
+       return {
+         inputRecorded: II.some((II => II.keys.length > 0)),
+         frames: II.flatMap((II => II.frames)),
+         states: II.flatMap((II => II.states)),
+         events: II.flatMap((II => II.events)),
+         actions: II.flatMap((II => II.actions)),
+         keys: II.flatMap((II => II.keys))
+       }
+     }
+ 
+     function gJ(II, JI) {
+       const {
+         actions: iI
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L37` → after: `L840-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L840-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L840-L910) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L37)

```diff
-       async emailOf(DD) {
+     }
+ 
+     function wJ(II, JI) {
+       const iI = II.actions.at(-1);
+       return void 0 === iI || 0 === iI.bits ? II : {
+         ...II,
+         actions: [...II.actions, {
+           atMs: JI,
+           bits: 0
+         }]
+       }
+     }
+ 
+     function MJ(II) {
+       return II.flatMap((II => {
+         let {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L39-L40` → after: `L912-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L912-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L912-L960) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L39-L40)

```diff
-         const kD = null !== (JD = await (null === (FD = await this.firebaseSdk()) || void 0 === FD ? void 0 : FD.getCurrentUserEmail(DD))) && void 0 !== JD ? JD : null;
-         return null === kD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), kD
+         this.videoGapRanges = QI(II.frames, this.data.videoSegments, JI), null !== this.activity && (iI = this.activity.hidden, pI = JI, iI.length === pI.length && iI.every(((II, JI) => II.startMs === pI[JI].startMs && II.endMs === pI[JI].endMs))) || (this.activity = {
+           hidden: JI,
+           Lk: IJ(this.data.domEvents, this.domClock, JI)
+         }), this.inactiveRangeList = function(II, JI, iI, pI) {
+           const rI = [...JI];
+           if (II.length > 0) {
+             let JI = iI.startMs;
+             for (const mI of [...II, {
+                 startMs: iI.endMs,
+                 endMs: iI.endMs
+               }]) {
+               const II = mI.startMs - 1e3;
+               II - JI >= pI && rI.push({
+                 startMs: JI,
+                 endMs: II
+               }), JI = Math.max(JI, mI.endMs)
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L44-L47` → after: `L964-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L964-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L964-L1087) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L44-L47)

```diff
-     function tD() {
-       const DD = new jD((() => UD.bloxdSdkManager.firebase()), (DD => {
-           window.__VM.push(((JD, FD) => {
-             FD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
+     function kJ(II) {
+       return JI => II >= JI.startMs && II < JI.endMs
+     }
+     class eJ {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (II, JI, iI) => {
+             let {
+               replayer: pI
+             } = iI;
+             this.record(II), JI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(pI)
+             })))
+           }
+         }
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L49-L51` → after: `L1089-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1089-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L1089-L1272) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((DD, JD) => {
-             JD.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }(JI, iI) ? JI : null;
+         if (LJ.has(pI)) {
+           return JI.split(";").every((II => nJ(II, iI))) ? bJ("", JI, iI) : null
+         }
+         return PJ.has(pI) ? nJ(JI, iI) ? JI : null : "_csstext" === pI ? VJ(JI, iI) : qJ.test(JI) ? AJ(JI, iI) : JI
+       }
+       if (Array.isArray(JI)) return JI.map((II => bJ("", II, iI)));
+       if (null !== JI && "object" === typeof JI) {
+         const pI = "style" === II.toLowerCase(),
+           rI = {};
+         for (const [II, EI] of Object.entries(JI)) rI[II] = bJ(pI ? "" : II, EI, iI);
+         const {
+           id: mI
+         } = rI;
+         if ("number" === typeof mI && iI.styleTextIds.has(mI))
+           for (const II of ["textContent", "value"]) {
+ ... (168 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L53-L56` → after: `L1274-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1274-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L1274-L1281) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L53-L56)

```diff
-         })),
-         JD = JD => {
-           DD.onLogin(JD.type).catch((DD => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", DD)
+         }(function(II, JI) {
+           const iI = {
+             hosts: JI,
+             styleTextIds: GJ(II)
+           };
+           return II.map((II => II.type === GI.d.Meta ? II : {
+             ...II,
+             data: bJ("data", II.data, iI)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L59-L60` → after: `L1437-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1437-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/342.js#L1437-L2710) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/342.js#L59-L60)

```diff
-         FD = uD.userContextManager.peekCurrentUserContext();
-       null !== FD && JD(FD), dD.h.subscribe("userContextUpdated", JD)
+         mI = II => rI(II) * 2 ** 24 + 65536 * rI(II + 1) + 256 * rI(II + 2) + rI(II + 3);
+       let EI = 0,
+         gI = !1,
+         wI = !1,
+         MI = 0;
+       for (; EI + 8 <= iI;) {
+         const II = String.fromCharCode(rI(EI + 4), rI(EI + 5), rI(EI + 6), rI(EI + 7));
+         let JI = mI(EI);
+         if (1 === JI) {
+           if (EI + 16 > iI) break;
+           JI = mI(EI + 8) * 2 ** 32 + mI(EI + 12)
+         } else 0 === JI && (JI = iI - EI);
+         if (JI < 8 || EI + JI > iI) break;
+         EI += JI, "moov" === II ? gI = !0 : "moof" === II ? wI = !0 : "mdat" === II && wI ? (wI = !1, MI = EI) : !wI && MI > 0 && (MI = EI)
+       }
+       return gI && MI > 0 ? MI : null
+ ... (1258 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L4)

```diff
-   43822: (DD, JD, FD) => {
+   44106: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L80-L96` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L8) · [Before (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L80-L96)

```diff
-       dc: () => wD,
-       dg: () => NF,
-       ed: () => pJ,
-       ee: () => QJ,
-       ef: () => iF,
-       fb: () => gD,
-       g: () => xD,
-       gb: () => uk,
-       gc: () => JJ,
-       gg: () => LF,
-       hb: () => AJ,
-       hd: () => uJ,
-       he: () => RJ,
-       hg: () => vF,
-       i: () => qD,
-       if: () => aF,
- ... (1 more removed lines; see GitHub link above)
+       h: () => WE,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L98-L144` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10) · [Before (L98-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L98-L144)

```diff
-       jb: () => QD,
-       jc: () => hJ,
-       jd: () => FJ,
-       jg: () => YF,
-       kf: () => TF,
-       ld: () => cD,
-       le: () => DJ,
-       lf: () => oF,
-       mb: () => wJ,
-       md: () => SD,
-       mg: () => qF,
-       n: () => pF,
-       nb: () => WJ,
-       nc: () => lD,
-       oe: () => AD,
-       of: () => HF,
- ... (31 more removed lines; see GitHub link above)
+       n: () => xw
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L146-L571` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L12-L31) · [Before (L146-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L146-L571)

```diff
-     const kD = -2147483648,
-       sD = 12,
-       UD = 12,
-       xD = 4095,
-       dD = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       uD = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (410 more removed lines; see GitHub link above)
+     var pI, rI = Object.defineProperty,
+       mI = (II, JI, iI) => ((II, JI, iI) => JI in II ? rI(II, JI, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: iI
+       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
+       EI = Object.defineProperty,
+       gI = (II, JI, iI) => ((II, JI, iI) => JI in II ? EI(II, JI, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: iI
+       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
+       wI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(wI || {});
+     const MI = {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L574-L575` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L34-L37) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L574-L575)

```diff
-         BYTES: 4,
-         au: (DD, JD) => DD.getUint16(JD + 0, !0)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L577-L629` → after: `L39-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L39-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L39-L92) · [Before (L577-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L577-L629)

```diff
-       HJ = {
-         BYTES: 360,
-         eye: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         localPos: (DD, JD, FD) => DD.getFloat64(JD + 24 + 8 * FD, !0),
-         KJD: (DD, JD, FD) => DD.getFloat64(JD + 48 + 8 * FD, !0),
-         viewProj: (DD, JD, FD) => DD.getFloat32(JD + 72 + 4 * FD, !0),
-         origin: (DD, JD, FD) => DD.getInt32(JD + 136 + 4 * FD, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 148, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 152, !0),
-         tanHalfFovX: (DD, JD) => DD.getFloat32(JD + 156, !0),
-         tanHalfFovY: (DD, JD) => DD.getFloat32(JD + 160, !0),
-         viewportCss: (DD, JD, FD) => DD.getFloat32(JD + 164 + 4 * FD, !0),
-         localVel: (DD, JD, FD) => DD.getFloat32(JD + 172 + 4 * FD, !0),
-         actionDir: (DD, JD, FD) => DD.getFloat32(JD + 184 + 4 * FD, !0),
-         localId: (DD, JD) => DD.getInt32(JD + 196, !0),
-         playerFlags: (DD, JD) => DD.getUint32(JD + 200, !0),
- ... (37 more removed lines; see GitHub link above)
+       xI = {},
+       kI = {};
+ 
+     function eI(II) {
+       if (xI[II]) return xI[II];
+       const JI = globalThis[II],
+         iI = JI.prototype,
+         pI = II in MI ? MI[II] : void 0,
+         rI = Boolean(pI && pI.every((II => {
+           var JI, pI;
+           return Boolean(null == (pI = null == (JI = Object.getOwnPropertyDescriptor(iI, II)) ? void 0 : JI.get) ? void 0 : pI.toString().includes("[native code]"))
+         }))),
+         mI = II in uI ? uI[II] : void 0,
+         EI = Boolean(mI && mI.every((II => {
+           var JI;
+           return "function" === typeof iI[II] && (null == (JI = iI[II]) ? void 0 : JI.toString().includes("[native code]"))
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L631-L636` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L94-L95) · [Before (L631-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L631-L636)

```diff
-       oJ = {
-         BYTES: 16,
-         voxelsPtr: (DD, JD) => DD.getUint32(JD + 0, !0),
-         version: (DD, JD) => DD.getUint32(JD + 4, !0),
-         generation: (DD, JD) => DD.getUint32(JD + 8, !0),
-         held: (DD, JD) => DD.getUint32(JD + 12, !0)
+       childNodes: function(II) {
+         return DI("Node", II, "childNodes")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L638-L646` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L97-L98) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L638-L646)

```diff
-       gJ = {
-         BYTES: 64,
-         listener: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         forward: (DD, JD, FD) => DD.getFloat32(JD + 24 + 4 * FD, !0),
-         up: (DD, JD, FD) => DD.getFloat32(JD + 36 + 4 * FD, !0),
-         dropped: (DD, JD) => DD.getUint32(JD + 48, !0),
-         unfollowed: (DD, JD) => DD.getUint32(JD + 52, !0),
-         underwater: (DD, JD) => DD.getUint32(JD + 56, !0),
-         waterNear: (DD, JD) => DD.getUint32(JD + 60, !0)
+       parentNode: function(II) {
+         return DI("Node", II, "parentNode")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L648-L652` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L100-L101) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L648-L652)

```diff
-       vJ = {
-         BYTES: 8,
-         item: (DD, JD) => DD.getUint16(JD + 0, !0),
-         amount: (DD, JD) => DD.getUint16(JD + 2, !0),
-         attrVersion: (DD, JD) => DD.getUint32(JD + 4, !0)
+       parentElement: function(II) {
+         return DI("Node", II, "parentElement")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L654-L665` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L103-L104) · [Before (L654-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L654-L665)

```diff
-       PJ = {
-         BYTES: 76,
-         version: (DD, JD) => DD.getUint32(JD + 0, !0),
-         state: (DD, JD) => DD.getUint8(JD + 4),
-         cameraMode: (DD, JD) => DD.getUint8(JD + 5),
-         Yj: (DD, JD) => DD.getUint32(JD + 8, !0),
-         totalTicks: (DD, JD) => DD.getUint32(JD + 12, !0),
-         speed: (DD, JD) => DD.getFloat32(JD + 16, !0),
-         markIn: (DD, JD) => DD.getUint32(JD + 20, !0),
-         markOut: (DD, JD) => DD.getUint32(JD + 24, !0),
-         editVersion: (DD, JD) => DD.getUint32(JD + 28, !0),
-         drops: (DD, JD, FD) => DD.getUint32(JD + 32 + 4 * FD, !0)
+       textContent: function(II) {
+         return DI("Node", II, "textContent")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L667-L672` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L106-L107) · [Before (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L667-L672)

```diff
-       lJ = {
-         BYTES: 6,
-         flags: (DD, JD) => DD.getUint8(JD + 0),
-         harvestType: (DD, JD) => DD.getUint8(JD + 1),
-         harvestLevel: (DD, JD) => DD.getUint8(JD + 2),
-         attachedTop: (DD, JD) => DD.getUint16(JD + 4, !0)
+       firstChild: function(II) {
+         return DI("Node", II, "firstChild")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L674-L678` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L109-L110) · [Before (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L674-L678)

```diff
-       OJ = {
-         BYTES: 3,
-         flags: (DD, JD) => DD.getUint8(JD + 0),
-         harvests: (DD, JD) => DD.getUint8(JD + 1),
-         level: (DD, JD) => DD.getUint8(JD + 2)
+       lastChild: function(II) {
+         return DI("Node", II, "lastChild")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L680-L683` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L112-L113) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L680-L683)

```diff
-       QJ = {
-         BYTES: 12,
-         item: (DD, JD) => DD.getUint32(JD + 0, !0),
-         amount: (DD, JD) => DD.getFloat64(JD + 4, !0)
+       nextSibling: function(II) {
+         return DI("Node", II, "nextSibling")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L685-L690` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L115-L116) · [Before (L685-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L685-L690)

```diff
-       XJ = {
-         BYTES: 16,
-         recipes: (DD, JD) => DD.getUint32(JD + 0, !0),
-         ingredients: (DD, JD) => DD.getUint32(JD + 4, !0),
-         craftAllTimes: (DD, JD) => DD.getUint32(JD + 8, !0),
-         flags: (DD, JD) => DD.getUint32(JD + 12, !0)
+       previousSibling: function(II) {
+         return DI("Node", II, "previousSibling")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L692-L698` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L118-L119) · [Before (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L692-L698)

```diff
-       wJ = {
-         BYTES: 10,
-         item: (DD, JD) => DD.getUint16(JD + 0, !0),
-         recipe: (DD, JD) => DD.getUint16(JD + 2, !0),
-         produces: (DD, JD) => DD.getUint16(JD + 4, !0),
-         requires: (DD, JD) => DD.getUint16(JD + 6, !0),
-         flags: (DD, JD) => DD.getUint8(JD + 8)
+       contains: function(II, JI) {
+         return XI("Node", II, "contains")(JI)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L700-L703` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L121-L122) · [Before (L700-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L700-L703)

```diff
-       WJ = {
-         BYTES: 4,
-         amount: (DD, JD) => DD.getUint16(JD + 0, !0),
-         items: (DD, JD) => DD.getUint16(JD + 2, !0)
+       getRootNode: function(II) {
+         return XI("Node", II, "getRootNode")()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L705-L709` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L124-L125) · [Before (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L705-L709)

```diff
-       AJ = {
-         BYTES: 8,
-         amount: (DD, JD) => DD.getUint32(JD + 0, !0),
-         item: (DD, JD) => DD.getUint16(JD + 4, !0),
-         from: (DD, JD) => DD.getUint16(JD + 6, !0)
+       host: function(II) {
+         return II && "host" in II ? DI("ShadowRoot", II, "host") : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L711-L720` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L127-L128) · [Before (L711-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L711-L720)

```diff
-       DF = {
-         BYTES: 16,
-         serverId: (DD, JD) => DD.getInt32(JD + 0, !0),
-         len: (DD, JD) => DD.getUint32(JD + 4, !0),
-         kind: (DD, JD) => DD.getUint16(JD + 8, !0),
-         variation: (DD, JD) => DD.getUint16(JD + 10, !0),
-         pose: (DD, JD) => DD.getUint8(JD + 12),
-         meta: (DD, JD) => DD.getUint8(JD + 13),
-         mesh: (DD, JD) => DD.getUint8(JD + 14),
-         flags: (DD, JD) => DD.getUint8(JD + 15)
+       styleSheets: function(II) {
+         return II.styleSheets
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L722-L749` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L130-L131) · [Before (L722-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L722-L749)

```diff
-       JF = {
-         BYTES: 104,
-         terrainOpaque: (DD, JD) => DD.getUint32(JD + 0, !0),
-         terrainTransparent: (DD, JD) => DD.getUint32(JD + 4, !0),
-         terrainPack: (DD, JD) => DD.getUint32(JD + 8, !0),
-         earthSky: (DD, JD) => DD.getUint32(JD + 12, !0),
-         skyMeshes: (DD, JD) => DD.getUint32(JD + 16, !0),
-         regular: (DD, JD) => DD.getUint32(JD + 20, !0),
-         thin: (DD, JD) => DD.getUint32(JD + 24, !0),
-         line: (DD, JD) => DD.getUint32(JD + 28, !0),
-         text: (DD, JD) => DD.getUint32(JD + 32, !0),
-         particles: (DD, JD) => DD.getUint32(JD + 36, !0),
-         terrainParts: (DD, JD) => DD.getUint32(JD + 40, !0),
-         terrainCompiling: (DD, JD) => DD.getUint32(JD + 44, !0),
-         ringCopiesMax: (DD, JD) => DD.getUint32(JD + 48, !0),
-         ringBusyWrites: (DD, JD) => DD.getUint32(JD + 52, !0),
- ... (12 more removed lines; see GitHub link above)
+       shadowRoot: function(II) {
+         return II && "shadowRoot" in II ? DI("Element", II, "shadowRoot") : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L751-L756` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L133-L134) · [Before (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L751-L756)

```diff
-       FF = {
-         BYTES: 16,
-         fov: (DD, JD) => DD.getFloat32(JD + 0, !0),
-         baseFov: (DD, JD) => DD.getFloat32(JD + 4, !0),
-         aspect: (DD, JD) => DD.getFloat32(JD + 8, !0),
-         bodyHeading: (DD, JD) => DD.getFloat32(JD + 12, !0)
+       querySelector: function(II, JI) {
+         return DI("Element", II, "querySelector")(JI)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L758-L762` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L136-L137) · [Before (L758-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L758-L762)

```diff
-       kF = {
-         BYTES: 32,
-         eye: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 24, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 28, !0)
+       querySelectorAll: function(II, JI) {
+         return DI("Element", II, "querySelectorAll")(JI)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L764-L772` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L139-L141) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L764-L772)

```diff
-       sF = {
-         BYTES: 48,
-         feet: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         eyeHeight: (DD, JD) => DD.getFloat32(JD + 24, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 28, !0),
-         headingIsDrawn: (DD, JD) => DD.getUint32(JD + 32, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 36, !0),
-         lookHeading: (DD, JD) => DD.getFloat32(JD + 40, !0),
-         armourWorn: (DD, JD) => DD.getUint32(JD + 44, !0)
+       nowTimestamp: HI,
+       mutationObserverCtor: function() {
+         return [eI("MutationObserver").constructor, kI.MutationObserver ?? (() => {})]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L774-L858` → after: `L143-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L143-L158) · [Before (L774-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L774-L858)

```diff
-       UF = 32,
-       xF = 63,
-       dF = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (69 more removed lines; see GitHub link above)
+       patch: function(II, JI, iI) {
+         try {
+           if (!(JI in II)) return () => {};
+           const pI = II[JI],
+             rI = iI(pI);
+           return "function" === typeof rI && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: pI
+             }
+           })), II[JI] = rI, () => {
+             II[JI] = pI
+           }
+         } catch {
+           return () => {}
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L919` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L163) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L919)

```diff
-       return zF.buffer !== DD.buffer && (zF = new Uint8Array(DD.buffer)), zF
+       return II.nodeType === II.ELEMENT_NODE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L922-L925` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L166-L168) · [Before (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L922-L925)

```diff
-     function tF(DD, JD, FD) {
-       const kD = DD.Zj(66, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function ZI(II) {
+       const JI = II && "host" in II && "mode" in II && qI.host(II) || null;
+       return Boolean(JI && "shadowRoot" in JI && qI.shadowRoot(JI) === II)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L928-L931` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L171-L172) · [Before (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L928-L931)

```diff
-     function eF(DD, JD, FD) {
-       const kD = DD.Zj(67, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function KI(II) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(II)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L934-L937` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L175-L186) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L934-L937)

```diff
-     function yF(DD, JD, FD) {
-       const kD = DD.Zj(68, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function yI(II) {
+       try {
+         const iI = II.rules || II.cssRules;
+         if (!iI) return null;
+         let pI = II.href;
+         !pI && II.ownerNode && (pI = II.ownerNode.baseURI);
+         const rI = Array.from(iI, (II => cI(II, pI))).join("");
+         return (JI = rI).includes(" background-clip: text;") && !JI.includes(" -webkit-background-clip: text;") && (JI = JI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JI
+       } catch (iI) {
+         return null
+       }
+       var JI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L940-L944` → after: `L189-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L189-L215) · [Before (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L940-L944)

```diff
-     function hF(DD, JD, FD, kD) {
-       const sD = DD.Zj(69, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function cI(II, JI) {
+       if (function(II) {
+           return "styleSheet" in II
+         }(II)) {
+         let JI;
+         try {
+           JI = yI(II.styleSheet) || function(II) {
+             const {
+               cssText: JI
+             } = II;
+             if (JI.split('"').length < 3) return JI;
+             const iI = ["@import", `url(${JSON.stringify(II.href)})`];
+             return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
+           }(II)
+         } catch (iI) {
+           JI = II.cssText
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L946-L951` → after: `L217-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L217-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L217-L259) · [Before (L946-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L946-L951)

```diff
- 
-     function rF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(128, JD, 4 + sD.length);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint8(UD + 0, FD), xD.setUint16(UD + 2, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 4), !0
+     class nI {
+       constructor() {
+         gI(this, "idNodeMap", new Map), gI(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(II) {
+         var JI;
+         if (!II) return -1;
+         return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
+       }
+       YG(II) {
+         return this.idNodeMap.get(II) || null
+       }
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
+       }
+       getMeta(II) {
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L954-L957` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L262-L263) · [Before (L954-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L954-L957)

```diff
-     function GF(DD, JD, FD) {
-       const kD = DD.Zj(131, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setInt32(kD + 0, FD, !0), !0
+     function CI() {
+       return new nI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L960-L963` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L266-L276) · [Before (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L960-L963)

```diff
-     function BF(DD, JD, FD) {
-       const kD = DD.Zj(132, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function FI(II) {
+       let {
+         element: JI,
+         maskInputOptions: iI,
+         tagName: pI,
+         type: rI,
+         value: mI,
+         maskInputFn: EI
+       } = II, gI = mI || "";
+       const wI = rI && NI(rI);
+       return (iI[pI.toLowerCase()] || wI && iI[wI]) && (gI = EI ? EI(gI, JI) : "*".repeat(gI.length)), gI
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L966-L969` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L279-L280) · [Before (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L966-L969)

```diff
-     function LF(DD, JD, FD) {
-       const kD = DD.Zj(133, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function NI(II) {
+       return II.toLowerCase()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L972-L975` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L284-L286) · [Before (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L972-L975)

```diff
-     function SF(DD, JD, FD) {
-       const kD = DD.Zj(144, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function VI(II) {
+       const JI = II.type;
+       return II.hasAttribute("data-rr-is-password") ? "password" : JI ? NI(JI) : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L978-L982` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L289-L297) · [Before (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L978-L982)

```diff
-     function fF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(145, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), xD.setInt32(UD + 8, sD, !0), !0
+     function bI(II, JI) {
+       let iI;
+       try {
+         iI = new URL(II, JI ?? window.location.href)
+       } catch (rI) {
+         return null
+       }
+       const pI = iI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == pI ? void 0 : pI[1]) ?? null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L985-L989` → after: `L304-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L304-L319) · [Before (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L985-L989)

```diff
-     function nF(DD, JD, FD, kD) {
-       const sD = DD.Zj(256, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint16(sD + 0, FD, !0), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function fI(II, JI) {
+       return (II || "").replace(WI, ((II, iI, pI, rI, mI, EI) => {
+         const gI = pI || mI || EI,
+           wI = iI || rI || "";
+         if (!gI) return II;
+         if (GI.test(gI) || jI.test(gI)) return `url(${wI}${gI}${wI})`;
+         if (oI.test(gI)) return `url(${wI}${gI}${wI})`;
+         if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
+         const MI = gI.split("#")[0],
+           uI = gI.substring(MI.length),
+           xI = JI.split("#")[0].split("/"),
+           kI = MI.split("/");
+         xI.pop();
+         for (const JI of kI) "." !== JI && (".." === JI ? xI.pop() : xI.push(JI));
+         return `url(${wI}${xI.join("/")}${uI}${wI})`
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L992-L995` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L325-L326) · [Before (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L992-L995)

```diff
-     function qF(DD, JD, FD) {
-       const kD = DD.Zj(258, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function TI(II) {
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(SI, "") : II.replace(tI, "$1")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L998-L1005` → after: `L329-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L329-L378) · [Before (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L998-L1005)

```diff
-     function IF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       const pD = DD.Zj(320, JD, 48 + uD.length);
-       if (pD < 0) return !1;
-       const zD = DD.view;
-       zD.setUint32(pD + 0, FD, !0), zD.setUint16(pD + 4, kD, !0), zD.setUint16(pD + 6, sD, !0), zD.setUint32(pD + 8, UD, !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
-       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
+     function dI(II, JI) {
+       return function(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const pI = Array.from(JI.childNodes),
+           rI = [];
+         let mI = 0;
+         if (pI.length > 1 && II && "string" === typeof II) {
+           let JI = TI(II, iI);
+           const EI = JI.length / II.length;
+           for (let gI = 1; gI < pI.length; gI++)
+             if (pI[gI].textContent && "string" === typeof pI[gI].textContent) {
+               const wI = TI(pI[gI].textContent, iI),
+                 MI = 100;
+               let uI = 3;
+               for (; uI < wI.length && (wI[uI].match(/[a-zA-Z0-9]/) || -1 !== wI.indexOf(wI.substring(0, uI), 1)); uI++);
+               for (; uI < wI.length; uI++) {
+ ... (34 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1008-L1015` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L383-L384) · [Before (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1008-L1015)

```diff
-     function cF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       const pD = DD.Zj(321, JD, 48 + uD.length);
-       if (pD < 0) return !1;
-       const zD = DD.view;
-       zD.setUint32(pD + 0, FD, !0), zD.setInt32(pD + 4, kD, !0), zD.setUint16(pD + 8, sD, !0), zD.setUint16(pD + 10, UD, !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
-       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
+     function YI() {
+       return aI++
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1018-L1025` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L391-L392) · [Before (L1018-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1018-L1025)

```diff
-     function CF(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = DD.Zj(322, JD, 44 + xD.length);
-       if (dD < 0) return !1;
-       const uD = DD.view;
-       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat32(dD + 32 + 4 * pD, UD[pD], !0);
-       return jF(uD).set(xD, uD.byteOffset + dD + 44), !0
+     function zI(II, JI) {
+       return JI && "" !== JI.trim() ? IJ(II, JI) : JI
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1028-L1031` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L395-L396) · [Before (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1028-L1031)

```diff
-     function ZF(DD, JD, FD) {
-       const kD = DD.Zj(323, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function BI(II) {
+       return Boolean("svg" === II.tagName || II.ownerSVGElement)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1034-L1040` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L399-L404) · [Before (L1034-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1034-L1040)

```diff
-     function VF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(324, JD, 32 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       dD.setUint32(xD + 0, FD, !0), dD.setUint32(xD + 4, kD, !0);
-       for (let uD = 0; uD < 3; uD++) dD.setFloat64(xD + 8 + 8 * uD, sD[uD], !0);
-       return jF(dD).set(UD, dD.byteOffset + xD + 32), !0
+     function IJ(II, JI) {
+       let iI = vI.get(II);
+       if (iI || (iI = II.createElement("a"), vI.set(II, iI)), JI) {
+         if (JI.startsWith("blob:") || JI.startsWith("data:")) return JI
+       } else JI = "";
+       return iI.setAttribute("href", JI), iI.href
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1043-L1044` → after: `L407-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L407-L444) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1043-L1044)

```diff
-     function bF(DD, JD) {
-       return !(DD.Zj(325, JD, 0) < 0)
+     function JJ(II, JI, iI, pI) {
+       return pI ? "src" === iI || "href" === iI && ("use" !== JI || "#" !== pI[0]) || "xlink:href" === iI && "#" !== pI[0] || "background" === iI && ["table", "td", "th"].includes(JI) ? zI(II, pI) : "srcset" === iI ? function(II, JI) {
+         if ("" === JI.trim()) return JI;
+         let iI = 0;
+ 
+         function pI(II) {
+           let pI;
+           const rI = II.exec(JI.substring(iI));
+           return rI ? (pI = rI[0], iI += pI.length, pI) : ""
+         }
+         const rI = [];
+         for (; pI(lI), !(iI >= JI.length);) {
+           let mI = pI(UI);
+           if ("," === mI.slice(-1)) mI = zI(II, mI.substring(0, mI.length - 1)), rI.push(mI);
+           else {
+             let pI = "";
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1047-L1082` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L447-L448) · [Before (L1047-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1047-L1082)

```diff
-     function TF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(384, JD, 16);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setUint32(xD + 0, FD, !0), dD.setUint32(xD + 4, kD, !0), dD.setFloat32(xD + 8, sD, !0), dD.setFloat32(xD + 12, UD, !0), !0
-     }
- 
-     function iF(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = DD.Zj(385, JD, 36 + xD.length);
-       if (dD < 0) return !1;
-       const uD = DD.view;
-       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
-       return uD.setUint32(dD + 32, UD, !0), jF(uD).set(xD, uD.byteOffset + dD + 36), !0
-     }
- 
- ... (20 more removed lines; see GitHub link above)
+     function iJ(II, JI, iI) {
+       return ["video", "audio"].includes(II) && "autoplay" === NI(JI)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1086-L1088` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L452-L458) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1086-L1088)

```diff
-       const kD = DD.Zj(388, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+       if (!II) return !1;
+       if (II.nodeType !== II.ELEMENT_NODE) return !!iI && pJ(qI.parentNode(II), JI, iI);
+       for (let pI = II.classList.length; pI--;) {
+         const iI = II.classList[pI];
+         if (JI.test(iI)) return !0
+       }
+       return !!iI && pJ(qI.parentNode(II), JI, iI)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1092-L1095` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L462-L480) · [Before (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1092-L1095)

```diff
-       const sD = DD.Zj(389, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setInt32(sD + 0, FD, !0), UD.setFloat32(sD + 4, kD, !0), !0
+       let rI;
+       if (hI(II)) {
+         if (rI = II, !qI.childNodes(rI).length) return !1
+       } else {
+         if (null === qI.parentElement(II)) return !1;
+         rI = qI.parentElement(II)
+       }
+       try {
+         if ("string" === typeof JI) {
+           if (pI) {
+             if (rI.closest(`.${JI}`)) return !0
+           } else if (rI.classList.contains(JI)) return !0
+         } else if (pJ(rI, JI, pI)) return !0;
+         if (iI)
+           if (pI) {
+             if (rI.closest(iI)) return !0
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1098-L1102` → after: `L483-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L483-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L483-L695) · [Before (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1098-L1102)

```diff
-     function MF(DD, JD, FD, kD) {
-       const sD = DD.Zj(390, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setInt32(sD + 0, FD, !0), UD.setFloat32(sD + 4, kD, !0), !0
+     function mJ(II, JI) {
+       const {
+         doc: iI,
+         mirror: pI,
+         blockClass: rI,
+         blockSelector: mI,
+         needsMask: EI,
+         inlineStylesheet: gI,
+         maskInputOptions: MI = {},
+         maskTextFn: uI,
+         maskInputFn: xI,
+         dataURLOptions: kI = {},
+         inlineImages: eI,
+         recordCanvas: PI,
+         keepIframeSrcFn: DI,
+         newlyAddedElement: LI = !1,
+ ... (197 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1105-L1109` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L698-L699) · [Before (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1105-L1109)

```diff
-     function NF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(391, JD, 12);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setFloat32(xD + 0, FD, !0), dD.setFloat32(xD + 4, kD, !0), dD.setUint8(xD + 8, sD), dD.setUint8(xD + 9, UD), !0
+     function EJ(II) {
+       return void 0 === II || null === II ? "" : II.toLowerCase()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1112-L1115` → after: `L702-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L702-L715) · [Before (L1112-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1112-L1115)

```diff
-     function aF(DD, JD, FD) {
-       const kD = DD.Zj(392, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function gJ(II) {
+       return !0 === II || "all" === II ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === II,
+         headMetaDescKeywords: "all" === II,
+         headTitleMutations: "all" === II
+       } : II || {}
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1118-L1122` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L718-L935) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1118-L1122)

```diff
-     function RF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(393, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint32(UD + 0, FD, !0), xD.setUint16(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
+     function wJ(II, JI) {
+       const {
+         doc: iI,
+         mirror: pI,
+         blockClass: rI,
+         blockSelector: mI,
+         maskTextClass: EI,
+         maskTextSelector: gI,
+         skipChild: MI = !1,
+         inlineStylesheet: uI = !0,
+         maskInputOptions: xI = {},
+         maskTextFn: kI,
+         maskInputFn: eI,
+         slimDOMOptions: PI,
+         dataURLOptions: DI = {},
+         inlineImages: LI = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1125-L1133` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L961-L962) · [Before (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1125-L1133)

```diff
-     function HF(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD) {
-       const tD = DD.Zj(394, JD, 56 + jD.length);
-       if (tD < 0) return !1;
-       const eD = DD.view;
-       eD.setUint32(tD + 0, FD, !0), eD.setUint16(tD + 4, kD, !0), eD.setUint8(tD + 6, sD), eD.setUint8(tD + 7, UD);
-       for (let yD = 0; yD < 3; yD++) eD.setFloat64(tD + 8 + 8 * yD, xD[yD], !0);
-       eD.setFloat32(tD + 32, dD, !0), eD.setInt32(tD + 36, uD, !0);
-       for (let yD = 0; yD < 3; yD++) eD.setFloat32(tD + 40 + 4 * yD, pD[yD], !0);
-       return eD.setFloat32(tD + 52, zD, !0), jF(eD).set(jD, eD.byteOffset + tD + 56), !0
+     function kJ(II) {
+       return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1136-L1139` → after: `L965-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L965-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L965-L984) · [Before (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1136-L1139)

```diff
-     function oF(DD, JD, FD) {
-       const kD = DD.Zj(398, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function eJ(II) {
+       if (II.__esModule) return II;
+       var JI = II.default;
+       if ("function" == typeof JI) {
+         var iI = function II() {
+           return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
+         };
+         iI.prototype = JI.prototype
+       } else iI = {};
+       return Object.defineProperty(iI, "__esModule", {
+         value: !0
+       }), Object.keys(II).forEach((function(JI) {
+         var pI = Object.getOwnPropertyDescriptor(II, JI);
+         Object.defineProperty(iI, JI, pI.get ? pI : {
+           enumerable: !0,
+           get: function() {
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1142-L1146` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L990-L1024) · [Before (L1142-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1142-L1146)

```diff
-     function gF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(399, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint32(UD + 0, FD, !0), xD.setUint32(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
+     function LJ() {
+       if (PJ) return DJ.exports;
+       PJ = 1;
+       var II = String,
+         JI = function() {
+           return {
+             isColorSupported: !1,
+             reset: II,
+             bold: II,
+             dim: II,
+             italic: II,
+             underline: II,
+             inverse: II,
+             hidden: II,
+             strikethrough: II,
+             black: II,
+ ... (19 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1149-L1154` → after: `L1034-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1034-L1077) · [Before (L1149-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1149-L1154)

```diff
-     function vF(DD, JD, FD) {
-       const kD = DD.Zj(400, JD, 128);
-       if (kD < 0) return !1;
-       const sD = DD.view;
-       for (let UD = 0; UD < 32; UD++) sD.setFloat32(kD + 0 + 4 * UD, FD[UD], !0);
-       return !0
+     function hJ() {
+       if (qJ) return HJ;
+       qJ = 1;
+       let II = LJ(),
+         JI = XJ;
+       class iI extends Error {
+         constructor(II, JI, pI, rI, mI, EI) {
+           super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = J … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(iI) {
+           if (!this.source) return "";
+           let pI = this.source;
+           null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
+ ... (28 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1157-L1160` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1081-L1082) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1157-L1160)

```diff
-     function PF(DD, JD, FD) {
-       const kD = DD.Zj(448, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setFloat32(kD + 0, FD, !0), !0
+     function ni() {
+       return ZJ || (ZJ = 1, ci.isClean = Symbol("isClean"), ci.my = Symbol("my")), ci
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1163-L1168` → after: `L1085-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1085-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1085-L1251) · [Before (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1163-L1168)

```diff
-     function lF(DD, JD, FD, kD) {
-       const sD = DD.Zj(450, JD, 12);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 2; xD++) UD.setFloat32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setUint8(sD + 8, kD), !0
+     function Ci() {
+       if (yJ) return KJ;
+       yJ = 1;
+       const II = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+         semicolon: !1
+ ... (151 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1171-L1175` → after: `L1254-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1254-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1254-L1262) · [Before (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1171-L1175)

```diff
-     function OF(DD, JD, FD, kD) {
-       const sD = DD.Zj(452, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
+     function Fi() {
+       if (nJ) return cJ;
+       nJ = 1;
+       let II = Ci();
+ 
+       function JI(JI, iI) {
+         new II(iI).stringify(JI)
+       }
+       return cJ = JI, JI.default = JI, cJ
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1178-L1182` → after: `L1265-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1265-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1265-L1484) · [Before (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1178-L1182)

```diff
-     function QF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(454, JD, 4);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint8(UD + 0, FD), xD.setUint8(UD + 1, kD), xD.setUint8(UD + 2, sD), !0
+     function Ni() {
+       if (FJ) return CJ;
+       FJ = 1;
+       let {
+         isClean: II,
+         my: JI
+       } = ni(), iI = hJ(), pI = Ci(), rI = Fi();
+ 
+       function mI(II, JI) {
+         let iI = new II.constructor;
+         for (let pI in II) {
+           if (!Object.prototype.hasOwnProperty.call(II, pI)) continue;
+           if ("proxyCache" === pI) continue;
+           let rI = II[pI],
+             EI = typeof rI;
+           "parent" === pI && "object" === EI ? JI && (iI[pI] = JI) : "source" === pI ? iI[pI] = rI : Array.isArray(rI) ? iI[pI] = rI.map((II => mI(II, iI))) : ("object" === EI && null !== rI && (rI = mI(rI)), iI[pI] = rI)
+ ... (204 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1185-L1190` → after: `L1487-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1487-L1502) · [Before (L1185-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1185-L1190)

```diff
-     function XF(DD, JD, FD, kD) {
-       const sD = DD.Zj(455, JD, 40);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 9; xD++) UD.setInt32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setUint32(sD + 36, kD, !0), !0
+     function Ai() {
+       if (AJ) return NJ;
+       AJ = 1;
+       let II = Ni();
+       class JI extends II {
+         constructor(II) {
+           II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
+             ...II,
+             value: String(II.value)
+           }), super(II), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return NJ = JI, JI.default = JI, NJ
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1193-L1197` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1505-L1524) · [Before (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1193-L1197)

```diff
-     function wF(DD, JD, FD, kD) {
-       const sD = DD.Zj(456, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
+     function Vi() {
+       if (bJ) return VJ;
+       bJ = 1;
+       return VJ = {
+         nanoid: function() {
+           let II = "",
+             JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; JI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return II
+         },
+         customAlphabet: function(II) {
+           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let iI = "",
+               pI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
+             for (; pI--;) iI += II[Math.random() * II.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1200-L1206` → after: `L1527-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1527-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1527-L1606) · [Before (L1200-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1200-L1206)

```diff
-     function WF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(457, JD, 16);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       for (let dD = 0; dD < 3; dD++) xD.setInt32(UD + 0 + 4 * dD, FD[dD], !0);
-       for (let dD = 0; dD < 3; dD++) xD.setInt8(UD + 12 + 1 * dD, kD[dD]);
-       return xD.setUint8(UD + 15, sD), !0
+     function bi() {
+       if (GJ) return WJ;
+       GJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         existsSync: iI,
+         readFileSync: pI
+       } = XJ, {
+         dirname: rI,
+         join: mI
+       } = XJ;
+       class EI {
+         constructor(II, JI) {
+           if (!1 === JI.map) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1209-L1214` → after: `L1609-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1609-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1609-L1746) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1209-L1214)

```diff
-     function AF(DD, JD, FD, kD) {
-       const sD = DD.Zj(458, JD, 16);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 3; xD++) UD.setFloat32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setFloat32(sD + 12, kD, !0), !0
+     function Wi() {
+       if (oJ) return jJ;
+       oJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         fileURLToPath: iI,
+         pathToFileURL: pI
+       } = XJ, {
+         isAbsolute: rI,
+         resolve: mI
+       } = XJ, {
+         nanoid: EI
+       } = Vi(), gI = XJ, wI = hJ(), MI = bi(), uI = Symbol("fromOffsetCache"), xI = Boolean(II && JI), kI = Boolean(mI && rI);
+       class eI {
+ ... (122 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1217-L1221` → after: `L1749-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1749-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1749-L1927) · [Before (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1217-L1221)

```diff
-     function Dk(DD, JD, FD, kD) {
-       const sD = DD.Zj(530, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function Gi() {
+       if (sJ) return fJ;
+       sJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         dirname: iI,
+         relative: pI,
+         resolve: rI,
+         sep: mI
+       } = XJ, {
+         pathToFileURL: EI
+       } = XJ, gI = Wi(), wI = Boolean(II && JI), MI = Boolean(iI && rI && pI && mI);
+       return fJ = class {
+         constructor(II, JI, iI, pI) {
+ ... (163 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1224-L1228` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1930-L1939) · [Before (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1224-L1228)

```diff
-     function Jk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(531, JD, 12 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setFloat32(xD + 0, FD, !0), dD.setFloat32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
+     function ji() {
+       if (SJ) return tJ;
+       SJ = 1;
+       let II = Ni();
+       class JI extends II {
+         constructor(II) {
+           super(II), this.type = "comment"
+         }
+       }
+       return tJ = JI, JI.default = JI, tJ
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1231-L1235` → after: `L1942-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1942-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L1942-L2134) · [Before (L1231-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1231-L1235)

```diff
-     function Fk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(532, JD, 12 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setInt32(xD + 0, FD, !0), dD.setInt32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
+     function oi() {
+       if (dJ) return TJ;
+       dJ = 1;
+       let II, JI, iI, pI, {
+           isClean: rI,
+           my: mI
+         } = ni(),
+         EI = Ai(),
+         gI = ji(),
+         wI = Ni();
+ 
+       function MI(II) {
+         return II.map((II => (II.nodes && (II.nodes = MI(II.nodes)), delete II.source, II)))
+       }
+ 
+       function uI(II) {
+ ... (177 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1238-L1242` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2137-L2157) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1238-L1242)

```diff
-     function kk(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(533, JD, 8 + sD.length);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 8), !0
+     function fi() {
+       if (OJ) return aJ;
+       OJ = 1;
+       let II, JI, iI = oi();
+       class pI extends iI {
+         constructor(II) {
+           super({
+             type: "document",
+             ...II
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new II(new JI, this, iI).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1245-L1246` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2160-L2166) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1245-L1246)

```diff
-     function sk(DD, JD) {
-       return !(DD.Zj(576, JD, 0) < 0)
+     function si() {
+       if (RJ) return YJ;
+       RJ = 1;
+       let II = {};
+       return YJ = function(JI) {
+         II[JI] || (II[JI] = !0, "undefined" !== typeof console && console.warn && console.warn(JI))
+       }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1249-L1256` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2169-L2189) · [Before (L1249-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1249-L1256)

```diff
-     function Uk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(577, JD, 36 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       dD.setUint8(xD + 0, FD);
-       for (let uD = 0; uD < 16; uD++) dD.setUint8(xD + 4 + 1 * uD, kD[uD]);
-       for (let uD = 0; uD < 16; uD++) dD.setUint8(xD + 20 + 1 * uD, sD[uD]);
-       return jF(dD).set(UD, dD.byteOffset + xD + 36), !0
+     function ti() {
+       if (UJ) return QJ;
+       UJ = 1;
+       class II {
+         constructor(II) {
+           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = II, JI.node && JI.node.source) {
+             let II = JI.node.rangeBy(JI);
+             this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
+           }
+           for (let iI in JI) this[iI] = JI[iI]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1259-L1263` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2192-L2216) · [Before (L1259-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1259-L1263)

```diff
-     function xk(DD, JD, FD, kD) {
-       const sD = DD.Zj(578, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function Si() {
+       if (vJ) return lJ;
+       vJ = 1;
+       let II = ti();
+       class JI {
+         constructor(II, JI, iI) {
+           this.processor = II, this.messages = [], this.root = JI, this.opts = iI, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(JI) {
+           let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           iI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iI.plugin = this.lastPlugin.postcssPlugin);
+           let pI = new II(JI, iI);
+           return this.messages.push(pI), pI
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1266-L1270` → after: `L2219-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2219-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2219-L2234) · [Before (L1266-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1266-L1270)

```diff
-     function dk(DD, JD, FD, kD, sD, UD, xD, dD) {
-       const uD = DD.Zj(579, JD, 36);
-       if (uD < 0) return !1;
-       const pD = DD.view;
-       return pD.setFloat64(uD + 0, FD, !0), pD.setFloat64(uD + 8, kD, !0), pD.setFloat64(uD + 16, sD, !0), pD.setFloat64(uD + 24, UD, !0), pD.setUint16(uD + 32, xD, !0), pD.setUint8(uD + 34, dD), !0
+     function Ti() {
+       if (Ji) return Ii;
+       Ji = 1;
+       let II = oi();
+       class JI extends II {
+         constructor(II) {
+           super(II), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return Ii = JI, JI.default = JI, II.registerAtRule(JI), Ii
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1272` → after: `L2236-L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2236-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L2236-L10158) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1272)

```diff
-     class uk {
+ 
+     function di() {
+       if (ri) return ii;
+       ri = 1;
+       let II, JI, iI = oi();
+       class pI extends iI {
+         constructor(II) {
+           super(II), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(II, JI, iI) {
+           let pI = super.normalize(II);
+           if (JI)
+             if ("prepend" === iI) this.nodes.length > 1 ? JI.raws.before = this.nodes[1].raws.before : delete JI.raws.before;
+             else if (this.first !== JI)
+             for (let rI of pI) rI.raws.before = JI.raws.before;
+           return pI
+ ... (7907 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1274` → after: `L10160-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10160-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10160-L10472) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1274)

```diff
-         this.core = DD, this.afterCall = JD
+         var iI = this;
+         if (mI(this, "wrapper"), mI(this, "iframe"), mI(this, "UNSAFE_replayCanvas", !1), mI(this, "service"), mI(this, "speedService"), mI(this, "config"), mI(this, "usingVirtualDom", !1), mI(this, "virtualDom", new nm), mI(this, "mouse"), mI(this, "mouseTail", null), mI(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const JI of [this.mouseTail, this.iframe]) JI && (JI.setAttribute("width", String(II.width)), JI.setAttribute("height", String(II.height)))
+           })), mI(this, "applyEventsSynchronously", (II => {
+             for (const JI of II) {
+               switch (JI.type) {
+                 case bE.DomContentLoaded:
+                 case bE.Load:
+                   continue;
+                 case bE.FullSnapshot:
+                 case bE.Meta:
+                 case bE.Plugin:
+                 case bE.IncrementalSnapshot:
+               }
+               this.getCastFn(JI, !0)()
+ ... (297 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1276-L1278` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10474-L10476) · [Before (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1276-L1278)

```diff
-       canModify(DD, JD, FD) {
-         const kD = this.core.m_(DD, JD, FD);
-         return this.afterCall(), kD
+       resume() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(II), this.emitter.emit(sE.Resume)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1280-L1282` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10478-L10479) · [Before (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1280-L1282)

```diff
-       terrainBlocked(DD, JD, FD, kD, sD) {
-         const UD = this.core.JJD(DD, JD, FD, kD, sD);
-         return this.afterCall(), UD
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(sE.Destroy)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1284-L1286` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10481-L10487) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1284-L1286)

```diff
-       jt(DD, JD, FD, kD) {
-         const sD = this.core.Zh(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       startLive(II) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: II
+           }
+         })
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1288-L1290` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10489-L10496) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1288-L1290)

```diff
-       blockData(DD, JD, FD) {
-         const kD = this.core.b_(DD, JD, FD);
-         return this.afterCall(), kD
+       addEvent(II) {
+         const JI = this.config.unpackFn ? this.config.unpackFn(II) : II;
+         uw(JI) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: JI
+           }
+         })))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1292-L1294` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10498-L10499) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1292-L1294)

```diff
-       cameraSweep(DD, JD, FD, kD, sD, UD, xD) {
-         const dD = this.core.i_(DD, JD, FD, kD, sD, UD, xD);
-         return this.afterCall(), dD
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1296-L1298` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10501-L10502) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1296-L1298)

```diff
-       hasServerTarget(DD) {
-         const JD = this.core.kDD(DD);
-         return this.afterCall(), JD
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1300-L1302` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10504-L10505) · [Before (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1300-L1302)

```diff
-       entityInteractable(DD) {
-         const JD = this.core.K3(DD);
-         return this.afterCall(), JD
+       resetCache() {
+         this.cache = Bi()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1304-L1306` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10507-L10519) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1304-L1306)

```diff
-       entityCrouching(DD) {
-         const JD = this.core.w6(DD);
-         return this.afterCall(), JD
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var JI;
+           if (!II.root.isConnected) throw new Error(Ip);
+           const iI = II.root.ownerDocument.createElement("iframe");
+           for (const [rI, mI] of Object.entries(II.iframeAttributes || {})) "sandbox" !== rI && iI.setAttribute(rI, mI);
+           iI.setAttribute("sandbox", "allow-same-origin"), II.root.appendChild(iI);
+           const pI = iI.contentDocument;
+           if (!pI || !iI.contentWindow) throw null == (JI = iI.parentNode) || JI.removeChild(iI), new Error(Ip);
+           return Jp.add(pI), iI
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Wg(this.iframe.contentWindow, this.iframe.contentDocument), LE(this.iframe.contentWindow))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1308-L1310` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10521-L10555) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1308-L1310)

```diff
-       entityDrawn(DD) {
-         const JD = this.core.H0(DD);
-         return this.afterCall(), JD
+       rebuildFullSnapshot(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const iI = [],
+           pI = new Set,
+           rI = (JI, rI) => {
+             if ("DIALOG" === JI.nodeName && pI.add(JI), this.collectIframeAndAttachDocument(iI, JI), this.mediaManager.isSupportedMediaElement(JI)) {
+               const {
+                 events: iI
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(JI, II.timestamp - iI[0].timestamp, this.mirror)
+             }
+             for (const II of this.config.plugins || []) II.onBuild && II.onBuild(JI, {
+               id: rI,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1312-L1314` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10557-L10575) · [Before (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1312-L1314)

```diff
-       predictServerPosition(DD, JD, FD, kD) {
-         const sD = this.core.fDD(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       insertStyleRules(II, JI) {
+         var iI;
+         const pI = (rI = this.config.blockClass, [`.${rI} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var rI;
+         if (this.config.pauseAnimation && pI.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), pI.length)
+           if (this.usingVirtualDom) {
+             const iI = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(iI, Sm(iI, this.virtualDom.unserializedId)), II.insertBefore(iI, JI), iI.rules.push({
+               source: WE.StyleSheetRule,
+               adds: pI.map(((II, JI) => ({
+                 rule: II,
+                 index: JI
+               })))
+             })
+           } else {
+             const rI = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1316-L1318` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10577-L10610) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1316-L1318)

```diff
-       setOtherEntitySetting(DD, JD, FD) {
-         const kD = this.core.oDD(DD, JD, FD);
-         return this.afterCall(), kD
+       attachDocumentToIframe(II, JI) {
+         const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           pI = [],
+           rI = new Set,
+           mI = (II, mI) => {
+             "DIALOG" === II.nodeName && rI.add(II), this.collectIframeAndAttachDocument(pI, II);
+             const EI = iI.getMeta(II);
+             if ((null == EI ? void 0 : EI.type) === tE.Element && "HTML" === (null == EI ? void 0 : EI.tagName.toUpperCase())) {
+               const {
+                 documentElement: II,
+                 head: iI
+               } = JI.contentDocument;
+               this.insertStyleRules(II, iI)
+             }
+             if (!this.usingVirtualDom)
+               for (const JI of this.config.plugins || []) JI.onBuild && JI.onBuild(II, {
+ ... (18 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1320-L1322` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10612-L10619) · [Before (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1320-L1322)

```diff
-       entityInfoBatch(DD) {
-         const JD = this.core.B3(DD);
-         return this.afterCall(), JD
+       collectIframeAndAttachDocument(II, JI) {
+         if (qE(JI, this.mirror)) {
+           const iI = this.newDocumentQueue.find((II => II.parentId === this.mirror.getId(JI)));
+           iI && II.push({
+             mutationInQueue: iI,
+             builtNode: JI
+           })
+         }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1324-L1326` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10621-L10643) · [Before (L1324-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1324-L1326)

```diff
-       entityName(DD) {
-         const JD = this.core.E1(DD);
-         return this.afterCall(), JD
+       waitForStylesheetLoad() {
+         var II;
+         const JI = null == (II = this.iframe.contentDocument) ? void 0 : II.head;
+         if (JI) {
+           const II = new Set;
+           let iI, pI = this.service.state;
+           const rI = () => {
+             pI = this.service.state
+           };
+           this.emitter.on(sE.Start, rI), this.emitter.on(sE.Pause, rI);
+           const mI = () => {
+             this.emitter.off(sE.Start, rI), this.emitter.off(sE.Pause, rI)
+           };
+           JI.querySelectorAll('link[rel="stylesheet"]').forEach((JI => {
+             JI.sheet || (II.add(JI), JI.addEventListener("load", (() => {
+               II.delete(JI), 0 === II.size && -1 !== iI && (pI.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(sE.LoadStylesheetEnd), iI && clearTimeout(iI), mI())
+ ... (7 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1328-L1330` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10645-L10653) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1328-L1330)

```diff
-       hasEffect(DD, JD) {
-         const FD = this.core.FDD(DD, JD);
-         return this.afterCall(), FD
+       async preloadAllImages() {
+         const II = [];
+         for (const JI of this.service.state.context.events)
+           if (JI.type === bE.IncrementalSnapshot && JI.data.source === WE.CanvasMutation) {
+             II.push(this.deserializeAndPreloadCanvasEvents(JI.data, JI));
+             ("commands" in JI.data ? JI.data.commands : [JI.data]).forEach((II => {
+               this.preloadImages(II, JI)
+             }))
+           } return Promise.all(II)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1332-L1334` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10655-L10661) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1332-L1334)

```diff
-       scratchPtr() {
-         const DD = this.core.KDD();
-         return this.afterCall(), DD
+       preloadImages(II, JI) {
+         if ("drawImage" === II.property && "string" === typeof II.args[0] && !this.imageMap.has(JI)) {
+           const II = document.createElement("canvas"),
+             JI = II.getContext("2d"),
+             iI = null == JI ? void 0 : JI.createImageData(II.width, II.height);
+           null == JI || JI.putImageData(iI, 0, 0)
+         }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1336-L1338` → after: `L10663-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10663-L10687) · [Before (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1336-L1338)

```diff
-       invSwap(DD, JD) {
-         const FD = this.core.jDD(DD, JD);
-         return this.afterCall(), FD
+       async deserializeAndPreloadCanvasEvents(II, JI) {
+         if (!this.canvasEventMap.has(JI)) {
+           const iI = {
+             isUnchanged: !0
+           };
+           if ("commands" in II) {
+             const pI = await Promise.all(II.commands.map((async II => {
+               const JI = await Promise.all(II.args.map(Iw(this.imageMap, null, iI)));
+               return {
+                 ...II,
+                 args: JI
+               }
+             })));
+             !1 === iI.isUnchanged && this.canvasEventMap.set(JI, {
+               ...II,
+               commands: pI
+ ... (9 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1340-L1342` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10689-L10850) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1340-L1342)

```diff
-       invMove(DD, JD, FD) {
-         const kD = this.core.uDD(DD, JD, FD);
-         return this.afterCall(), kD
+       applyIncremental(II, JI) {
+         var iI, pI, rI;
+         const {
+           data: mI
+         } = II;
+         switch (mI.source) {
+           case WE.Mutation:
+             try {
+               this.applyMutation(mI, JI)
+             } catch (EI) {
+               this.warn(`Exception in mutation ${EI.message||EI}`, mI)
+             }
+             break;
+           case WE.Drag:
+           case WE.TouchMove:
+           case WE.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1344-L1346` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L10852-L11020) · [Before (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1344-L1346)

```diff
-       invQuickMove(DD, JD, FD, kD) {
-         const sD = this.core.pDD(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       applyMutation(II, JI) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && JI && (this.usingVirtualDom = !0, sm(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const wI in this.legacy_missingNodeRetryMap) try {
+             const II = this.legacy_missingNodeRetryMap[wI],
+               JI = fm(II.node, this.virtualDom, this.mirror);
+             JI && (II.node = JI)
+           } catch (gI) {
+             this.warn(gI)
+           }
+         const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         II.removes = II.removes.filter((JI => !!iI.YG(JI.id) || (this.warnNodeNotFound(II, JI.id), !1))), II.removes.forEach((JI => {
+           var pI;
+           const rI = iI.YG(JI.id);
+           if (!rI) return;
+           let mI = iI.YG(JI.parentId);
+           if (!mI) return this.warnNodeNotFound(II, JI.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1348-L1350` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11022-L11043) · [Before (L1348-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1348-L1350)

```diff
-       invRemove(DD, JD, FD) {
-         const kD = this.core.zDD(DD, JD, FD);
-         return this.afterCall(), kD
+       applyScroll(II, JI) {
+         var iI, pI;
+         const rI = this.mirror.YG(II.id);
+         if (!rI) return this.debugNodeNotFound(II, II.id);
+         const mI = this.mirror.getMeta(rI);
+         if (rI === this.iframe.contentDocument) null == (iI = this.iframe.contentWindow) || iI.scrollTo({
+           top: II.y,
+           left: II.x,
+           behavior: JI ? "auto" : "smooth"
+         });
+         else if ((null == mI ? void 0 : mI.type) === tE.Document) null == (pI = rI.defaultView) || pI.scrollTo({
+           top: II.y,
+           left: II.x,
+           behavior: JI ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1352-L1354` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11045-L11050) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1352-L1354)

```diff
-       invEnchant(DD, JD, FD, kD, sD) {
-         const UD = this.core.dDD(DD, JD, FD, kD, sD);
-         return this.afterCall(), UD
+       applyInput(II) {
+         const JI = this.mirror.YG(II.id);
+         if (!JI) return this.debugNodeNotFound(II, II.id);
+         try {
+           JI.checked = II.isChecked, JI.value = II.text
+         } catch (iI) {}
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1356-L1358` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11052-L11078) · [Before (L1356-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1356-L1358)

```diff
-       craft(DD, JD, FD) {
-         const kD = this.core.craft(DD, JD, FD);
-         return this.afterCall(), kD
+       applySelection(II) {
+         try {
+           const JI = new Set,
+             iI = II.Lk.map((II => {
+               let {
+                 start: iI,
+                 startOffset: pI,
+                 end: rI,
+                 endOffset: mI
+               } = II;
+               const EI = this.mirror.YG(iI),
+                 gI = this.mirror.YG(rI);
+               if (!EI || !gI) return;
+               const wI = new Range;
+               wI.setStart(EI, pI), wI.setEnd(gI, mI);
+               const MI = EI.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1360-L1362` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11080-L11083) · [Before (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1360-L1362)

```diff
-       salvage(DD, JD, FD) {
-         const kD = this.core.salvage(DD, JD, FD);
-         return this.afterCall(), kD
+       applyStyleSheetMutation(II) {
+         var JI;
+         let iI = null;
+         II.styleId ? iI = this.styleMirror.getStyle(II.styleId) : II.id && (iI = (null == (JI = this.mirror.YG(II.id)) ? void 0 : JI.sheet) || null), iI && (II.source === WE.StyleSheetRule ? this.applyStyleSheetRule(II, iI) : II.source === WE.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1364-L1366` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11085-L11122) · [Before (L1364-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1364-L1366)

```diff
-       selectSlot(DD) {
-         const JD = this.core.EDD(DD);
-         return this.afterCall(), JD
+       applyStyleSheetRule(II, JI) {
+         var iI, pI, rI, mI;
+         if (null == (iI = II.adds) || iI.forEach((II => {
+             let {
+               rule: iI,
+               index: pI
+             } = II;
+             try {
+               if (Array.isArray(pI)) {
+                 const {
+                   positions: II,
+                   index: rI
+                 } = cE(pI), mI = yE(JI.cssRules, II);
+                 null == mI || mI.insertRule(iI, rI)
+               } else {
+                 const II = void 0 === pI ? void 0 : Math.min(pI, JI.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1368-L1370` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11124-L11132) · [Before (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1368-L1370)

```diff
-       closeChest() {
-         const DD = this.core.Y_();
-         return this.afterCall(), DD
+       applyStyleDeclaration(II, JI) {
+         if (II.set) {
+           const iI = yE(JI.rules, II.index);
+           (null == iI ? void 0 : iI.style) && iI.style.setProperty(II.set.property, II.set.value, II.set.priority)
+         }
+         if (II.remove) {
+           const iI = yE(JI.rules, II.index);
+           (null == iI ? void 0 : iI.style) && iI.style.removeProperty(II.remove.property)
+         }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1372-L1374` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11134-L11154) · [Before (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1372-L1374)

```diff
-       itemAttributesBatch(DD) {
-         const JD = this.core.tDD(DD);
-         return this.afterCall(), JD
+       applyAdoptedStyleSheet(II) {
+         var JI;
+         const iI = this.mirror.YG(II.id);
+         if (!iI) return;
+         null == (JI = II.styles) || JI.forEach((II => {
+           var JI;
+           let pI = null,
+             rI = null;
+           if (KE(iI) ? rI = (null == (JI = iI.ownerDocument) ? void 0 : JI.defaultView) || null : "#document" === iI.nodeName && (rI = iI.defaultView), rI) try {
+             pI = new rI.CSSStyleSheet, this.styleMirror.add(pI, II.styleId), this.applyStyleSheetRule({
+               source: WE.StyleSheetRule,
+               adds: II.rules
+             }, pI)
+           } catch (mI) {}
+         }));
+         let pI = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1376-L1378` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11156-L11174) · [Before (L1376-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1376-L1378)

```diff
-       itemNames() {
-         const DD = this.core.hK();
-         return this.afterCall(), DD
+       legacy_resolveMissingNode(II, JI, iI, pI) {
+         const {
+           previousId: rI,
+           nextId: mI
+         } = pI, EI = rI && II[rI], gI = mI && II[mI];
+         if (EI) {
+           const {
+             node: pI,
+             mutation: rI
+           } = EI;
+           JI.insertBefore(pI, iI), delete II[rI.node.id], delete this.legacy_missingNodeRetryMap[rI.node.id], (rI.previousId || rI.nextId) && this.legacy_resolveMissingNode(II, JI, pI, rI)
+         }
+         if (gI) {
+           const {
+             node: pI,
+             mutation: rI
+ ... (3 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1380-L1382` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11176-L11185) · [Before (L1380-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1380-L1382)

```diff
-       blockProps() {
-         const DD = this.core.T_();
-         return this.afterCall(), DD
+       moveAndHover(II, JI, iI, pI, rI) {
+         const mI = this.mirror.YG(iI);
+         if (!mI) return this.debugNodeNotFound(rI, iI);
+         const EI = ZE(mI, this.iframe),
+           gI = II * EI.absoluteScale + EI.x,
+           wI = JI * EI.absoluteScale + EI.y;
+         this.mouse.style.left = `${gI}px`, this.mouse.style.top = `${wI}px`, pI || this.drawMouseTail({
+           x: gI,
+           y: wI
+         }), this.hoverElements(mI)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1384-L1386` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11187-L11201) · [Before (L1384-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1384-L1386)

```diff
-       itemProps() {
-         const DD = this.core.eDD();
-         return this.afterCall(), DD
+       drawMouseTail(II) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: JI,
+           lineWidth: iI,
+           strokeStyle: pI,
+           duration: rI
+         } = !0 === this.config.mouseTail ? Mw : Object.assign({}, Mw, this.config.mouseTail), mI = () => {
+           if (!this.mouseTail) return;
+           const II = this.mouseTail.getContext("2d");
+           II && this.tailPositions.length && (II.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), II.beginPath(), II.lineWidth = iI, II.lineCap = JI, II.strokeStyle = pI, II.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((JI => I … [truncated]
+         };
+         this.tailPositions.push(II), mI(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((JI => JI !== II)), mI()
+         }), rI / this.speedService.state.context.timer.speed)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1388-L1390` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11203-L11209) · [Before (L1388-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1388-L1390)

```diff
-       salvageRecipe(DD) {
-         const JD = this.core.mDD(DD);
-         return this.afterCall(), JD
+       hoverElements(II) {
+         var JI;
+         null == (JI = this.lastHoveredRootNode || this.iframe.contentDocument) || JI.querySelectorAll(".\\:hover").forEach((II => {
+           II.classList.remove(":hover")
+         })), this.lastHoveredRootNode = II.getRootNode();
+         let iI = II;
+         for (; iI;) iI.classList && iI.classList.add(":hover"), iI = iI.parentElement
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1392-L1394` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11211-L11212) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1392-L1394)

```diff
-       craftingView(DD, JD, FD) {
-         const kD = this.core.P_(DD, JD, FD);
-         return this.afterCall(), kD
+       isUserInteraction(II) {
+         return II.type === bE.IncrementalSnapshot && (II.data.source > WE.Mutation && II.data.source <= WE.Input)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1396-L1398` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11214-L11219) · [Before (L1396-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1396-L1398)

```diff
-       directorView() {
-         const DD = this.core.I6();
-         return this.afterCall(), DD
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(sE.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1400-L1402` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11221-L11222) · [Before (L1400-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1400-L1402)

```diff
-       directorDefaultPose() {
-         const DD = this.core.l_();
-         return this.afterCall(), DD
+       warnNodeNotFound(II, JI) {
+         this.warn(`Node with id '${JI}' not found. `, II)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1404-L1406` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11224-L11225) · [Before (L1404-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1404-L1406)

```diff
-       directorEntity(DD) {
-         const JD = this.core.Q_(DD);
-         return this.afterCall(), JD
+       warnCanvasMutationFailed(II, JI) {
+         this.warn("Has error on canvas update", JI, "canvas mutation:", II)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1408-L1410` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11227-L11228) · [Before (L1408-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1408-L1410)

```diff
-       directorPose(DD, JD, FD, kD, sD, UD) {
-         const xD = this.core.A_(DD, JD, FD, kD, sD, UD);
-         return this.afterCall(), xD
+       debugNodeNotFound(II, JI) {
+         this.debug(`Node with id '${JI}' not found. `, II)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1412-L1414` → after: `L11230-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11230-L11234) · [Before (L1412-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1412-L1414)

```diff
-       passTimings(DD) {
-         const JD = this.core.GDD(DD);
-         return this.afterCall(), JD
+       warn() {
+         if (this.config.showWarning) {
+           for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+           this.config.logger.warn(ww, ...JI)
+         }
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1416-L1418` → after: `L11236-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/343.js#L11236-L11240) · [Before (L1416-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/343.js#L1416-L1418)

```diff
-       drawCensus() {
-         const DD = this.core.H6();
-         return this.afterCall(), DD
+       debug() {
+         if (this.config.showDebug) {
+           for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+           this.config.logger.log(ww, ...JI)
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L8)

```diff
-   43855: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => uD,
-       d: () => dD,
-       e: () => xD
+   44125: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       FirebaseError: () => pI.d,
+       SDK_VERSION: () => pI.g,
+       _DEFAULT_ENTRY_NAME: () => pI.h,
+       bY: () => pI.l,
+       _addOrOverwriteComponent: () => pI.m,
+       _apps: () => pI.n,
+       _clearComponents: () => pI.q,
+       _components: () => pI.u,
+       _getProvider: () => pI.w,
+       _registerComponent: () => pI.z,
+       _removeServiceInstance: () => pI.D,
+       deleteApp: () => pI.E,
+       getApp: () => pI.J,
+       getApps: () => pI.H,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10-L1123` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/344.js#L26-L27) · [Before (L10-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/344.js#L10-L1123)

```diff
-     var kD = FD(43861),
-       sD = FD(7543),
-       UD = FD(43868);
- 
-     function xD(DD) {
-       return DD.payloadKind === sD.xc.Msgpack ? (0, kD.e)(DD.payload) : void 0
-     }
- 
-     function dD(DD, JD) {
-       if (JD.payloadKind === sD.xc.Bytes || JD.payloadKind === sD.xc.MsgpackBin) return (0, UD.c)(DD, JD.payload)
-     }
- 
-     function uD(DD) {
-       return null !== DD && "object" === typeof DD
-     }
-   },
- ... (1098 more removed lines; see GitHub link above)
+     var pI = iI(44130);
+     (0, pI.O)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L4)

```diff
-   44033: (DD, JD, FD) => {
+   44142: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L6-L7` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L7-L30) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L6-L7)

```diff
-       b: () => sD,
-       d: () => UD
+       B: () => CI,
+       F: () => VI,
+       J: () => xI,
+       L: () => uI,
+       N: () => kI,
+       O: () => SI,
+       P: () => PI,
+       R: () => LI,
+       U: () => nI,
+       V: () => HI,
+       Y: () => qI,
+       Z: () => DI,
+       ab: () => XI,
+       c: () => eI,
+       e: () => yI,
+       eb: () => AI,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L9` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L32-L196) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L9)

```diff
-     let kD = Number.NEGATIVE_INFINITY;
+     const pI = function(II) {
+         const JI = [];
+         let iI = 0;
+         for (let pI = 0; pI < II.length; pI++) {
+           let rI = II.charCodeAt(pI);
+           rI < 128 ? JI[iI++] = rI : rI < 2048 ? (JI[iI++] = rI >> 6 | 192, JI[iI++] = 63 & rI | 128) : 55296 === (64512 & rI) && pI + 1 < II.length && 56320 === (64512 & II.charCodeAt(pI + 1)) ? (rI = 65536 + ((1023 & rI) << 10) + (1023 & II.charCodeAt(++pI)), JI[iI++] = rI >> 1 … [truncated]
+         }
+         return JI
+       },
+       rI = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L12` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L199) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L12)

```diff
-       kD = performance.now()
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L15-L16` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L202-L203) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L15-L16)

```diff
-     function UD(DD, JD) {
-       return JD - kD <= DD
+     function DI() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(PI())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L18-L32` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L205-L208) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L18-L32)

```diff
-   },
-   44009: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD
-     });
-     const kD = {
-       stop: () => kD,
-       fade: () => kD,
-       rate: () => kD,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => kD,
-       setPannerAttr: () => kD,
-       setPosition: () => kD,
-       setMuffle: () => kD
+ 
+     function LI() {
+       const II = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof II && void 0 !== II.id
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L47-L48` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L211-L220) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L47-L48)

```diff
-     function uD(DD) {
-       xD = !0;
+     function XI() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function HI() {
+       const II = PI();
+       return II.indexOf("MSIE ") >= 0 || II.indexOf("Trident/") >= 0
+     }
+ 
+     function qI() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L50-L52` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L222-L224) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L50-L52)

```diff
-         DD()
-       } finally {
-         xD = !1
+         return "object" === typeof indexedDB
+       } catch (II) {
+         return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L57-L69` → after: `L283-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L283-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L283-L361) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L57-L69)

```diff
-       if (xD) return !1;
-       switch (DD) {
-         case kD.Q.MouseDown:
-         case kD.Q.MouseUp:
-         case kD.Q.TouchStart:
-         case kD.Q.TouchEnd:
-         case kD.Q.TouchCancel:
-         case kD.Q.TouchButton:
-           return !0;
-         case kD.Q.KeyDown:
-         case kD.Q.KeyUp:
-           return 0 === (JD & sD.f.Repeat) && !(0, UD.d)(document.activeElement);
-         default:
+       if (II === JI) return !0;
+       const iI = Object.keys(II),
+         pI = Object.keys(JI);
+       for (const rI of iI) {
+         if (!pI.includes(rI)) return !1;
+         const iI = II[rI],
+           mI = JI[rI];
+         if (FI(iI) && FI(mI)) {
+           if (!CI(iI, mI)) return !1
+         } else if (iI !== mI) return !1
+       }
+       for (const rI of pI)
+         if (!iI.includes(rI)) return !1;
+       return !0
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L75-L77` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L405-L412) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L75-L77)

```diff
-       dD || (dD = !0, queueMicrotask((() => {
-         dD = !1, DD()
-       })))
+       let JI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oI;
+       const iI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jI) * Math.pow(JI, II),
+         pI = Math.round(sI * iI * (Math.random() - .5) * 2);
+       return Math.min(fI, iI + pI)
+     }
+ 
+     function SI(II) {
+       return II && II._delegate ? II._delegate : II
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L80-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L415) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L80-L86)

```diff
-   44120: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => kD
-     });
-     const kD = 2e3
-   },
-   44131: (DD, JD, FD) => {
+   44130: (II, JI, iI) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L88-L90` → after: `L417-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L417-L434) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L88-L90)

```diff
-       c: () => xD,
-       d: () => UD,
-       g: () => sD
+       d: () => mI.i,
+       g: () => xJ,
+       h: () => zI,
+       l: () => iJ,
+       m: () => pJ,
+       n: () => IJ,
+       q: () => gJ,
+       u: () => JJ,
+       w: () => mJ,
+       z: () => rJ,
+       D: () => EJ,
+       E: () => DJ,
+       J: () => eJ,
+       H: () => PJ,
+       K: () => kJ,
+       N: () => XJ,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L92` → after: `L436-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L436-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L436-L490) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L92)

```diff
-     let kD = null;
+     var pI = iI(44133),
+       rI = iI(44150),
+       mI = iI(44142);
+     let EI, gI;
+     const wI = new WeakMap,
+       MI = new WeakMap,
+       uI = new WeakMap,
+       xI = new WeakMap,
+       kI = new WeakMap;
+     let eI = {
+       get(II, JI, iI) {
+         if (II instanceof IDBTransaction) {
+           if ("done" === JI) return MI.get(II);
+           if ("objectStoreNames" === JI) return II.objectStoreNames || uI.get(II);
+           if ("store" === JI) return iI.objectStoreNames[1] ? void 0 : iI.objectStore(iI.objectStoreNames[0])
+         }
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L95` → after: `L493-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L493-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L493-L624) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L95)

```diff
-       kD = DD
+       if (II instanceof IDBRequest) return function(II) {
+         const JI = new Promise(((JI, iI) => {
+           const pI = () => {
+               II.removeEventListener("success", rI), II.removeEventListener("error", mI)
+             },
+             rI = () => {
+               JI(LI(II.result)), pI()
+             },
+             mI = () => {
+               iI(II.error), pI()
+             };
+           II.addEventListener("success", rI), II.addEventListener("error", mI)
+         }));
+         return JI.then((JI => {
+           JI instanceof IDBCursor && wI.set(JI, II)
+         })).catch((() => {})), kI.set(JI, II), JI
+ ... (116 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L99` → after: `L628-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L628-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L628-L644) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L99)

```diff
-       kD === DD && (kD = null)
+       const JI = II.name;
+       if (JJ.has(JI)) return nI.debug(`There were multiple attempts to register component ${JI}.`), !1;
+       JJ.set(JI, II);
+       for (const iI of IJ.values()) iJ(iI, II);
+       return !0
+     }
+ 
+     function mJ(II, JI) {
+       const iI = II.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return iI && iI.triggerHeartbeat(), II.container.getProvider(JI)
+     }
+ 
+     function EJ(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zI;
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L104` → after: `L750-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L750-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L750-L761) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L104)

```diff
-       null === (DD = kD) || void 0 === DD || DD()
+       let mI = null !== (rI = BI[II]) && void 0 !== rI ? rI : II;
+       iI && (mI += `-${iI}`);
+       const EI = mI.match(/\s|\//),
+         gI = JI.match(/\s|\//);
+       if (EI || gI) {
+         const II = [`Unable to register library "${mI}" with version "${JI}":`];
+         return EI && II.push(`library name "${mI}" contains illegal characters (whitespace or "/")`), EI && gI && II.push("and"), gI && II.push(`version name "${JI}" contains illegal characters (whitespace or "/")`), void nI.warn(II.join(" "))
+       }
+       rJ(new pI.f(`${mI}-version`, (() => ({
+         library: mI,
+         version: JI
+       })), "VERSION"))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L106-L107` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L763) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L106-L107)

```diff
-   },
-   44015: (DD, JD, FD) => {
+ 
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L109-L110` → after: `L765-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L765-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L765-L934) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L109-L110)

```diff
-       if (!Object.prototype.hasOwnProperty.call(DD, JD)) throw new TypeError("attempted to use private field on non-instance");
-       return DD
+       if (null !== II && "function" !== typeof II) throw MJ.create("invalid-log-argument");
+       (0, rI.g)(II, JI)
+     }
+ 
+     function HJ(II) {
+       (0, rI.f)(II)
+     }
+     const qJ = "firebase-heartbeat-store";
+     let hJ = null;
+ 
+     function ZJ() {
+       return hJ || (hJ = function(II, JI) {
+         let {
+           blocked: iI,
+           upgrade: pI,
+           blocking: rI,
+ ... (154 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L113-L114` → after: `L941-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L941-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L941-L1116) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L113-L114)

```diff
-       e: () => kD
-     })
+       e: () => gI,
+       f: () => rI
+     });
+     var pI = iI(44142);
+     class rI {
+       constructor(II, JI, iI) {
+         this.name = II, this.instanceFactory = JI, this.type = iI, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(II) {
+         return this.instantiationMode = II, this
+       }
+       setMultipleInstances(II) {
+         return this.multipleInstances = II, this
+       }
+       setServiceProps(II) {
+         return this.serviceProps = II, this
+ ... (160 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L116` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L1118) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L116)

```diff
-   44018: (DD, JD, FD) => {
+   44150: (II, JI, iI) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L118` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L1120-L1123) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L118)

```diff
-       d: () => sD
+       c: () => rI,
+       e: () => MI,
+       f: () => uI,
+       g: () => xI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L120` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L1125-L1201) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L120)

```diff
-     var kD = 0;
+     const pI = [];
+     var rI;
+     ! function(II) {
+       II[II.DEBUG = 0] = "DEBUG", II[II.VERBOSE = 1] = "VERBOSE", II[II.INFO = 2] = "INFO", II[II.WARN = 3] = "WARN", II[II.ERROR = 4] = "ERROR", II[II.SILENT = 5] = "SILENT"
+     }(rI || (rI = {}));
+     const mI = {
+         debug: rI.DEBUG,
+         verbose: rI.VERBOSE,
+         info: rI.INFO,
+         warn: rI.WARN,
+         error: rI.ERROR,
+         silent: rI.SILENT
+       },
+       EI = rI.INFO,
+       gI = {
+         [rI.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L123` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/345.js#L1204-L1232) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/345.js#L123)

```diff
-       return "__private_" + kD++ + "_" + DD
+       pI.forEach((JI => {
+         JI.setLogLevel(II)
+       }))
+     }
+ 
+     function xI(II, JI) {
+       for (const iI of pI) {
+         let pI = null;
+         JI && JI.level && (pI = mI[JI.level]), iI.userLogHandler = null === II ? null : function(JI, iI) {
+           for (var mI = arguments.length, EI = new Array(mI > 2 ? mI - 2 : 0), gI = 2; gI < mI; gI++) EI[gI - 2] = arguments[gI];
+           const wI = EI.map((II => {
+             if (null == II) return null;
+             if ("string" === typeof II) return II;
+             if ("number" === typeof II || "boolean" === typeof II) return II.toString();
+             if (II instanceof Error) return II.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L8` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L5-L18) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L8)

```diff
-   44158: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => tD,
-       h: () => uD,
-       l: () => zD
+   44159: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getAnalytics: () => RJ,
+       getGoogleAnalyticsClientId: () => vJ,
+       initializeAnalytics: () => QJ,
+       isSupported: () => UJ,
+       logEvent: () => ii,
+       setAnalyticsCollectionEnabled: () => Ii,
+       setConsent: () => ri,
+       setCurrentScreen: () => lJ,
+       setDefaultEventParameters: () => Ji,
+       setUserId: () => zJ,
+       setUserProperties: () => BJ,
+       settings: () => OJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L10-L17` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L20-L53) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L10-L17)

```diff
-     var kD = FD(2719),
-       sD = FD(1573),
-       UD = FD(43852),
-       xD = FD(43855),
-       dD = FD(43873);
-     const uD = new class {
-       constructor() {
-         this.members = new Map
+     var pI = iI(44130),
+       rI = iI(44150),
+       mI = iI(44142),
+       EI = iI(44133);
+     let gI, wI;
+     const MI = new WeakMap,
+       uI = new WeakMap,
+       xI = new WeakMap,
+       kI = new WeakMap,
+       eI = new WeakMap;
+     let PI = {
+       get(II, JI, iI) {
+         if (II instanceof IDBTransaction) {
+           if ("done" === JI) return uI.get(II);
+           if ("objectStoreNames" === JI) return II.objectStoreNames || xI.get(II);
+           if ("store" === JI) return iI.objectStoreNames[1] ? void 0 : iI.objectStore(iI.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L19-L36` → after: `L55-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L55-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L55-L476) · [Before (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L19-L36)

```diff
-       apply(DD) {
-         const JD = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const kD of DD.kF) {
-           let DD = this.members.get(kD.sF);
-           if (DD || (DD = {
-               name: null,
-               settings: {}
-             }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
-             const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
-             Object.assign(DD.settings, FD);
-             for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
-             JD.settingChanges.push({
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function LI(II) {
+       return "function" === typeof II ? DI(II) : (II instanceof IDBTransaction && function(II) {
+         if (uI.has(II)) return;
+         const JI = new Promise(((JI, iI) => {
+           const pI = () => {
+               II.removeEventListener("complete", rI), II.removeEventListener("error", mI), II.removeEventListener("abort", mI)
+             },
+             rI = () => {
+               JI(), pI()
+             },
+             mI = () => {
+               iI(II.error || new DOMException("AbortError", "AbortError")), pI()
+             };
+           II.addEventListener("complete", rI), II.addEventListener("error", mI), II.addEventListener("abort", mI)
+ ... (406 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L40-L46` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L558-L571) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L40-L46)

```diff
-         for (const kD of DD.uF) {
-           const DD = this.members.get(kD);
-           var FD;
-           if (DD) this.members.delete(kD), JD.removed.push({
-             playerId: kD,
-             name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
-           })
+       },
+       PJ = II => {
+         const JI = II.getProvider("app").getImmediate(),
+           iI = (0, pI.w)(JI, kJ).getImmediate();
+         return {
+           getId: () => async function(II) {
+             const JI = II,
+               {
+                 installationEntry: iI,
+                 registrationPromise: pI
+               } = await iJ(JI);
+             return pI ? pI.catch(console.error) : gJ(JI).catch(console.error), iI.fid
+           }(iI),
+           getToken: II => uJ(iI, II)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L48-L51` → after: `L573-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L573-L599) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L48-L51)

```diff
-         return JD
-       }
-       has(DD) {
-         return this.members.has(DD)
+       };
+     (0, pI.z)(new EI.f(kJ, eJ, "PUBLIC")), (0, pI.z)(new EI.f("installations-internal", PJ, "PRIVATE")), (0, pI.O)(yI, cI), (0, pI.O)(yI, cI, "esm2017");
+     const DJ = "analytics",
+       LJ = "https://www.googletagmanager.com/gtag/js",
+       XJ = new rI.e("@firebase/analytics"),
+       HJ = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L53-L54` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L601-L675) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+       return II
+     }
+ 
+     function ZJ(II) {
+       return Promise.all(II.map((II => II.catch((II => II)))))
+     }
+ 
+     function KJ(II, JI) {
+       const iI = function(II, JI) {
+           let iI;
+           return window.trustedTypes && (iI = window.trustedTypes.createPolicy(II, JI)), iI
+         }("firebase-js-sdk-policy", {
+           createScriptURL: hJ
+         }),
+         pI = document.createElement("script"),
+         rI = `${LJ}?l=${II}&id=${JI}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L56-L58` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L677-L682) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L56-L58)

```diff
-       getName(DD) {
-         var JD, FD;
-         return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
+     }
+     const cJ = new class {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = II, this.intervalMillis = JI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L60-L62` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L684-L685) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L60-L62)

```diff
-       getSettings(DD) {
-         var JD;
-         return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
+       getThrottleMetadata(II) {
+         return this.throttleMetadata[II]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L64-L66` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L687-L688) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L64-L66)

```diff
-       getSetting(DD, JD) {
-         var FD;
-         return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
+       setThrottleMetadata(II, JI) {
+         this.throttleMetadata[II] = JI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L68-L69` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L690-L691) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       deleteThrottleMetadata(II) {
+         delete this.throttleMetadata[II]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L75` → after: `L696-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L696-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L696-L728) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L75)

```diff
-       return pD[DD]
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": II
+       })
+     }
+     async function CJ(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cJ,
+         iI = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: pI,
+         apiKey: rI,
+         measurementId: mI
+       } = II.options;
+       if (!pI) throw qJ.create("no-app-id");
+       if (!rI) {
+         if (mI) return {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L77` → after: `L730-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L730-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L730-L816) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L77)

```diff
-     const jD = new sD.c;
+     async function FJ(II, JI, iI) {
+       let {
+         throttleEndTimeMillis: pI,
+         backoffCount: rI
+       } = JI, EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cJ;
+       var gI;
+       const {
+         appId: wI,
+         measurementId: MI
+       } = II;
+       try {
+         await
+         function(II, JI) {
+           return new Promise(((iI, pI) => {
+             const rI = Math.max(JI - Date.now(), 0),
+               mI = setTimeout(iI, rI);
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L80` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L819) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L80)

```diff
-       return jD.add(DD)
+       VJ = II
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L84-L109` → after: `L823-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L823-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L823-L840) · [Before (L84-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L84-L109)

```diff
-       jD.callEach(DD, "a roster listener")
-     }(0, dD.l)(UD.bb, (DD => {
-       const JD = (0, xD.d)(UD.bb, DD);
-       if (void 0 === JD) return;
-       const FD = JD.kF.some((DD => {
-           let {
-             sF: JD,
-             UF: FD
-           } = DD;
-           return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
-         })),
-         {
-           added: sD,
-           removed: dD,
-           settingChanges: pD
-         } = uD.apply(JD),
- ... (10 more removed lines; see GitHub link above)
+       AJ = II
+     }
+     async function GJ(II, JI, iI, pI, rI, EI, gI) {
+       var wI;
+       const MI = CJ(II);
+       MI.then((JI => {
+         iI[JI.measurementId] = JI.appId, II.options.measurementId && JI.measurementId !== II.options.measurementId && XJ.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${JI.measurement … [truncated]
+       })).catch((II => XJ.error(II))), JI.push(MI);
+       const uI = async function() {
+         if (!(0, mI.Y)()) return XJ.warn(qJ.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, mI.jb)()
+         } catch (II) {
+           return XJ.warn(qJ.create("indexeddb-unavailable", {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L111-L132` → after: `L842-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L842-L855) · [Before (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L111-L132)

```diff
-         kD.b.replaceAll(DD)
-       }(), eD({
-         kind: "roster",
-         members: jD,
-         settings: zD
-       })
-     })), (0, dD.l)(UD.Q, (DD => {
-       const JD = (0, xD.d)(UD.Q, DD);
-       if (void 0 !== JD) {
-         for (const {
-             GD: DD,
-             BD: FD,
-             LD: kD
-           }
-           of JD) pD[DD] = {
-           ...pD[DD],
- ... (6 more removed lines; see GitHub link above)
+         return !0
+       }().then((II => II ? pI.getId() : void 0)), [xI, kI] = await Promise.all([MI, uI]);
+       (function(II) {
+         const JI = window.document.getElementsByTagName("script");
+         for (const iI of Object.values(JI))
+           if (iI.src && iI.src.includes(LJ) && iI.src.includes(II)) return iI;
+         return null
+       })(EI) || KJ(EI, xI.measurementId), VJ && (rI("consent", "default", VJ), bJ(void 0)), rI("js", new Date);
+       const eI = null !== (wI = null === gI || void 0 === gI ? void 0 : gI.config) && void 0 !== wI ? wI : {};
+       return eI.origin = "firebase", eI.update = !0, null != kI && (eI.firebase_id = kI), rI("config", xI.measurementId, eI), AJ && (rI("set", AJ), WJ(void 0)), xI.measurementId
+     }
+     class jJ {
+       constructor(II) {
+         this.app = II
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L134-L156` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L857-L866) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L134-L156)

```diff
-     })), (0, dD.f)((() => {
-       uD.clear(), pD = {}, kD.b.clear(), eD({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, dD.i)((() => {
-       uD.clear(), eD({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   56485: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       packetTapSource: () => tD
-     });
- ... (7 more removed lines; see GitHub link above)
+       _delete() {
+         return delete oJ[this.app.options.appId], Promise.resolve()
+       }
+     }
+     let oJ = {},
+       fJ = [];
+     const sJ = {};
+     let tJ, SJ, TJ = "dataLayer",
+       dJ = "gtag",
+       aJ = !1;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L159-L177` → after: `L869-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L869-L888) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L159-L177)

```diff
-       const JD = DD.host(),
-         FD = [],
-         kD = [NaN, NaN, NaN];
-       let UD = Number.MAX_SAFE_INTEGER,
-         xD = !1;
-       if (null !== JD && void 0 !== JD && JD.isCoreRunning)
-         if (JD.api.readPosition(JD.api.localId, kD)) {
-           xD = JD.chunks.isLoaded(kD[0], kD[1], kD[2]);
-           const DD = JD.api.apiView;
-           UD = Math.max(Math.abs(sD.y.localVel(DD, 0, 0)), Math.abs(sD.y.localVel(DD, 0, 1)), Math.abs(sD.y.localVel(DD, 0, 2))), xD || FD.push("the player's chunk isn't stored")
-         } else FD.push("the local player hasn't spawned");
-       else FD.push("no game session");
-       const dD = DD.header();
-       let zD = !0;
-       if (DD.rendererBound()) {
-         var jD, tD;
- ... (3 more removed lines; see GitHub link above)
+       if (aJ) throw qJ.create("already-initialized");
+       II.dataLayerName && (TJ = II.dataLayerName), II.gtagName && (dJ = II.gtagName)
+     }
+ 
+     function YJ(II, JI, iI) {
+       ! function() {
+         const II = [];
+         if ((0, mI.R)() && II.push("This is a browser extension environment."), (0, mI.m)() || II.push("Cookies are not available."), II.length > 0) {
+           const JI = II.map(((II, JI) => `(${JI+1}) ${II}`)).join(" "),
+             iI = qJ.create("invalid-analytics-context", {
+               errorInfo: JI
+             });
+           XJ.warn(iI.message)
+         }
+       }();
+       const pI = II.options.appId;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L179-L190` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L890-L911) · [Before (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L179-L190)

```diff
-       const eD = xD ? 0 : 1;
-       return {
-         gameState: uD.e.get("gameState"),
-         playerChunkReady: xD,
-         pendingChunks: eD,
-         pendingByQueue: {
-           playerChunk: eD
-         },
-         sceneReady: zD,
-         notReady: FD,
-         playerPosition: kD,
-         playerSpeed: UD
+       if (null != oJ[pI]) throw qJ.create("already-exists", {
+         id: pI
+       });
+       if (!aJ) {
+         ! function(II) {
+           let JI = [];
+           Array.isArray(window[II]) ? JI = window[II] : window[II] = JI
+         }(TJ);
+         const {
+           wrappedGtag: II,
+           gtagCore: JI
+         } = function(II, JI, iI, pI, rI) {
+           let mI = function() {
+             for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+             window[pI].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L204-L273` → after: `L925-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L925-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/346.js#L925-L943) · [Before (L204-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/346.js#L204-L273)

```diff
-       const JD = () => {
-           const DD = (0, dD.h)();
-           return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
-         },
-         FD = [0, 0, 0];
-       return {
-         loadState: () => {
-           const FD = zD({
-               host: dD.h,
-               ...DD
-             }),
-             kD = JD(),
-             [UD, xD, uD] = FD.playerPosition;
-           let pD = 0;
-           if (kD && Number.isFinite(UD) && Number.isFinite(xD) && Number.isFinite(uD))
-             for (const [DD, JD, dD] of jD) kD.chunks.isLoaded(UD + DD * sD.L, xD + JD * sD.L, uD + dD * sD.L) || pD++;
- ... (54 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const iI = (0, pI.w)(II, DJ);
+       if (iI.isInitialized()) {
+         const II = iI.getImmediate();
+         if ((0, mI.B)(JI, iI.getOptions())) return II;
+         throw qJ.create("already-initialized")
+       }
+       return iI.initialize({
+         options: JI
+       })
+     }
+     async function UJ() {
+       if ((0, mI.R)()) return !1;
+       if (!(0, mI.m)()) return !1;
+       if (!(0, mI.Y)()) return !1;
+       try {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L21` → after: `L5-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L5-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L88) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L21)

```diff
-   44217: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       iconPackKib: () => tD,
-       loadIconPack: () => uD,
-       packedBlockTexture: () => zD,
-       packedItemSprite: () => jD
-     });
-     let kD = null,
-       sD = null,
-       UD = null;
-     const xD = new Map,
-       dD = new Set;
- 
-     function uD() {
-       const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return UD ??= (async () => {
- ... (2 more removed lines; see GitHub link above)
+     44161: (II, JI, iI) => {
+         iI.r(JI), iI.d(JI, {
+           ActionCodeOperation: () => kI,
+           ActionCodeURL: () => vJ,
+           AuthCredential: () => sJ,
+           AuthErrorCodes: () => XI,
+           EmailAuthCredential: () => YJ,
+           EmailAuthProvider: () => BJ,
+           FacebookAuthProvider: () => ri,
+           FactorId: () => wI,
+           GithubAuthProvider: () => Ei,
+           GoogleAuthProvider: () => mi,
+           OAuthCredential: () => QJ,
+           OAuthProvider: () => ii,
+           OperationType: () => xI,
+           PhoneAuthCredential: () => lJ,
+ ... (68 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L23-L33` → after: `L90-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L90-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/347.js#L90-L3176) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/347.js#L23-L33)

```diff
-         if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
-         const UD = await JD.blob(),
-           xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           dD = JSON.parse(await UD.slice(4, 4 + xD).text());
-         let uD = 4 + xD;
-         const pD = DD => {
-             const JD = new Map;
-             for (const [FD, kD] of DD) JD.set(FD, {
-               start: uD,
-               end: uD + kD
-             }), uD += kD;
+         var pI = iI(44142),
+           rI = iI(44130);
+ 
+         function mI(II, JI) {
+           var iI = {};
+           for (var pI in II) Object.prototype.hasOwnProperty.call(II, pI) && JI.indexOf(pI) < 0 && (iI[pI] = II[pI]);
+           if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
+             var rI = 0;
+             for (pI = Object.getOwnPropertySymbols(II); rI < pI.length; rI++) JI.indexOf(pI[rI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, pI[rI]) && (iI[pI[rI]] = II[pI[rI]])
+           }
+           return iI
+         }
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var EI = iI(44150),
+ ... (3071 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L36-L72` → after: `L3928-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L3928-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/347.js#L3928-L4026) · [Before (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/347.js#L36-L72)

```diff
-           zD = pD(dD.blocks),
-           jD = pD(dD.items);
-         if (uD !== UD.size) throw new Error(`its header lists ${uD} bytes of its ${UD.size}`);
-         return kD = UD, sD = {
-           blocks: zD,
-           items: jD
-         }, !0
-       })().catch((DD => (UD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), UD
-     }
- 
-     function pD(DD, JD, FD) {
-       if (null === FD) return null;
-       const UD = `${DD}/${JD}`;
-       if (null === kD || null === sD) return dD.add(UD), FD;
-       const uD = xD.get(UD);
-       if (void 0 !== uD) return uD;
- ... (21 more removed lines; see GitHub link above)
+           ar = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
+           ]);
+ 
+         function Or(II) {
+           const JI = II.config;
+           nI(JI.authDomain, II, "auth-domain-config-required");
+           const iI = JI.emulator ? WI(JI, "emulator/auth/iframe") : `https://${II.config.authDomain}/__/auth/iframe`,
+             mI = {
+               apiKey: JI.apiKey,
+               appName: II.name,
+               v: rI.g
+             },
+             EI = ar.get(II.config.apiHost);
+ ... (83 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/348.js#L4)

```diff
-   44235: (DD, JD, FD) => {
+   44170: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/348.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/348.js#L6)

```diff
-       default: () => kD
+       VenatusHashedEmailId: () => xI,
+       hashEmailForVenatus: () => uI,
+       normaliseEmailForVenatus: () => MI,
+       startVenatusHashedEmailId: () => kI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L63` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L60) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/348.js#L8-L63)

```diff
-     const kD = {
-       welcome: FD.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: FD.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: FD.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: FD.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: FD.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: FD.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: FD.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: FD.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: FD.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: FD.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: FD.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: FD.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: FD.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: FD.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: FD.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var pI = iI(1108),
+       rI = iI(1222),
+       mI = iI(1821),
+       EI = iI(6252),
+       gI = iI(19),
+       wI = iI(1488);
+ 
+     function MI(II) {
+       const JI = II.trim().toLowerCase(),
+         iI = JI.lastIndexOf("@");
+       return "gmail.com" !== JI.slice(iI + 1) ? JI : `${JI.slice(0,iI).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     }
+     async function uI(II) {
+       const JI = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(MI(II)));
+       return (0, EI.l)(new Uint8Array(JI))
+     }
+ ... (34 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L9` → after: `L4-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L144) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L9)

```diff
-   44551: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       AchievementsMenuBody: () => CD,
-       AchievementsTabLabel: () => SD,
-       AchievementsTabShown: () => ID,
-       default: () => nD
+   44180: (II, JI, iI) => {
+     iI.d(JI, {
+       $: () => vJ,
+       $b: () => RI,
+       $d: () => ZI,
+       $e: () => Vi,
+       $f: () => li,
+       Ab: () => gJ,
+       Ac: () => xJ,
+       Ad: () => wI,
+       Ae: () => ji,
+       Af: () => zi,
+       C: () => RJ,
+       Cc: () => CI,
+       Cd: () => uI,
+       De: () => fi,
+ ... (125 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L11-L28` → after: `L146-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L146-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L146-L802) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L11-L28)

```diff
-     FD(41656);
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1447),
-       dD = FD(1902),
-       uD = FD(44559),
-       pD = FD(44600),
-       zD = FD(44607),
-       jD = FD(44632),
-       tD = FD(44692),
-       eD = FD(44640),
-       yD = FD(44701),
-       hD = FD(41681),
-       rD = FD(44719),
-       GD = FD(38275),
- ... (2 more removed lines; see GitHub link above)
+     const pI = -2147483648,
+       rI = 12,
+       mI = 12,
+       EI = 4095,
+       gI = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       wI = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L30-L53` → after: `L804-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L804-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L804-L859) · [Before (L30-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L30-L53)

```diff
-     function SD(DD) {
-       var JD, FD;
-       let {
-         labelled: kD
-       } = DD;
-       const {
-         t: sD,
-         selectedLanguage: UD
-       } = (0, xD.I)(), {
-         claimable: dD
-       } = (0, pD.c)(), uD = (0, pD.f)(), zD = (0, hD.i)(uD ? null : yD.i), jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, null), tD = uD ? dD.length : null !== (JD = null === (FD = jD.snapshot) || void 0 === FD ? void 0 : FD.claimable.length) && void 0 !== JD ? JD :  … [truncated]
-       return (0, BD.jsxs)(BD.Fragment, {
-         children: [(0, BD.jsx)("span", {
-           className: kD ? "PauseMenuIconName" : "VisuallyHidden",
-           children: sD("achievements:tab")
-         }), tD > 0 && (0, BD.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+     function Mi(II, JI, iI, pI, rI) {
+       var mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI;
+       switch (II) {
+         case 32:
+           return 4 === pI && (null === (mI = rI.tickEnd) || void 0 === mI || mI.call(rI, XJ.Tx(JI, iI)), !0);
+         case 33:
+           return 12 === pI && (null === (EI = rI.entitySpawned) || void 0 === EI || EI.call(rI, HJ.serverId(JI, iI), HJ.index(JI, iI), HJ.kind(JI, iI)), !0);
+         case 34:
+           return 12 === pI && (null === (gI = rI.entityDespawned) || void 0 === gI || gI.call(rI, HJ.serverId(JI, iI), HJ.index(JI, iI), HJ.kind(JI, iI)), !0);
+         case 39:
+           return !(pI < 20) && (null === (wI = rI.changeBlockFail) || void 0 === wI || wI.call(rI, qJ.pos(JI, iI, 0), qJ.pos(JI, iI, 1), qJ.pos(JI, iI, 2), qJ.actual(JI, iI), qJ.dataLen(JI, iI), iI + 20, pI - 20), !0);
+         case 46:
+           return 0 === pI && (null === (MI = rI.changeBlockFailEnd) || void 0 === MI || MI.call(rI), !0);
+         case 48:
+           return 20 === pI && (null === (uI = rI.inventoryEvent) || void 0 === uI || uI.call(rI, hJ.what(JI, iI), hJ.value(JI, iI), hJ.pos(JI, iI, 0), hJ.pos(JI, iI, 1), hJ.pos(JI, iI, 2), hJ.block(JI, iI)), !0);
+         case 49:
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L56-L63` → after: `L862-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L862-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L862-L914) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L56-L63)

```diff
-       claim: async DD => {
-         if (!uD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
-         (0, hD.h)()
-       },
-       claimAll: async () => {
-         if (!uD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, hD.h)()
-       }
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+       ParticleBurst: 320,
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L66-L91` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L918-L919) · [Before (L66-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L66-L91)

```diff
-     function nD() {
-       const DD = (0, pD.c)(),
-         JD = !0 === DD.hidden;
-       (0, kD.useEffect)((() => {
-         JD && UD.d.openPage(sD.n.SETTINGS)
-       }), [JD]);
-       const FD = (0, pD.f)(),
-         xD = (0, eD.h)(),
-         [uD] = (0, kD.useState)(rD.e);
-       (0, kD.useEffect)((() => {
-         (0, dD.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, rD.d)()
-       }), []);
-       const zD = (0, hD.i)(FD ? null : yD.i),
-         jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, yD.e);
- ... (10 more removed lines; see GitHub link above)
+     function ki(II) {
+       return xi.buffer !== II.buffer && (xi = new Uint8Array(II.buffer)), xi
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L94-L113` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L922-L925) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L94-L113)

```diff
-     function qD(DD) {
-       let {
-         failed: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, xD.I)();
-       return (0, BD.jsx)(GD.e, {
-         className: "AchievementsMenu",
-         children: (0, BD.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, BD.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: JD && (0, BD.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: FD("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function ei(II, JI, iI) {
+       const pI = II.Ax(66, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint8(pI + 0, iI), !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L116-L125` → after: `L928-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L928-L931) · [Before (L116-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L116-L125)

```diff
-     function ID(DD) {
-       let {
-         children: JD
-       } = DD;
-       const {
-         hidden: FD
-       } = (0, pD.c)();
-       return !0 === FD ? null : (0, BD.jsx)(BD.Fragment, {
-         children: JD
-       })
+     function Pi(II, JI, iI) {
+       const pI = II.Ax(67, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint32(pI + 0, iI, !0), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L127-L128` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L933-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L933-L937) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L127-L128)

```diff
-     async function cD(DD) {
-       if (!uD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
+ 
+     function Di(II, JI, iI) {
+       const pI = II.Ax(68, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint8(pI + 0, iI), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L131-L187` → after: `L940-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L940-L945) · [Before (L131-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L131-L187)

```diff
-     function CD(DD) {
-       let {
-         snapshot: JD,
-         canChange: FD,
-         saveShowcase: kD = (FD ? cD : null),
-         claims: sD = (FD ? fD : null),
-         friends: UD,
-         openOnKey: dD = null,
-         tabsInMenuBar: uD = !0
-       } = DD;
-       const {
-         t: eD
-       } = (0, xD.I)(), yD = {
-         claims: sD,
-         saveShowcase: kD,
-         rarities: (0, pD.b)(),
- ... (41 more removed lines; see GitHub link above)
+     function Li(II, JI, iI, pI) {
+       const rI = II.Ax(69, JI, 4 + pI.length);
+       if (rI < 0) return !1;
+       const mI = II.view;
+       return mI.setUint8(rI + 0, iI), ki(mI).set(pI, mI.byteOffset + rI + 4), !0
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L189-L193` → after: `L947-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L947-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L947-L1133) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L189-L193)

```diff
-     function UD(DD) {
-       sD = {
-         key: DD,
-         atMs: performance.now()
-       }
+     function Xi(II, JI, iI, pI, rI) {
+       const mI = II.Ax(128, JI, 4 + rI.length);
+       if (mI < 0) return !1;
+       const EI = II.view;
+       return EI.setUint8(mI + 0, iI), EI.setUint16(mI + 2, pI, !0), ki(EI).set(rI, EI.byteOffset + mI + 4), !0
+     }
+ 
+     function Hi(II, JI, iI) {
+       const pI = II.Ax(131, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setInt32(pI + 0, iI, !0), !0
+     }
+ 
+     function qi(II, JI, iI) {
+       const pI = II.Ax(132, JI, 4);
+       if (pI < 0) return !1;
+ ... (171 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L196-L197` → after: `L1136-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L1136-L1139) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L196-L197)

```diff
-     function xD() {
-       return sD && performance.now() - sD.atMs < kD ? sD.key : null
+     function Oi(II, JI, iI) {
+       const pI = II.Ax(398, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint32(pI + 0, iI, !0), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L200-L201` → after: `L1142-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1142-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/349.js#L1142-L1419) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/349.js#L200-L201)

```diff
-     function dD() {
-       sD = null
+     function Yi(II, JI, iI, pI, rI) {
+       const mI = II.Ax(399, JI, 12);
+       if (mI < 0) return !1;
+       const EI = II.view;
+       return EI.setUint32(mI + 0, iI, !0), EI.setUint32(mI + 4, pI, !0), EI.setFloat32(mI + 8, rI, !0), !0
+     }
+ 
+     function Ri(II, JI, iI) {
+       const pI = II.Ax(400, JI, 128);
+       if (pI < 0) return !1;
+       const rI = II.view;
+       for (let mI = 0; mI < 32; mI++) rI.setFloat32(pI + 0 + 4 * mI, iI[mI], !0);
+       return !0
+     }
+ 
+     function Qi(II, JI, iI) {
+ ... (262 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   44607: (DD, JD, FD) => {
+   44207: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L6)

```diff
-       c: () => AD
+       b: () => wI,
+       f: () => gI,
+       g: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L342` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L10-L16) · [Before (L8-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L342)

```diff
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(4323),
-       uD = FD(41676),
-       pD = FD(1447),
-       zD = FD(2458),
-       jD = FD(38277),
-       tD = FD(6797),
-       eD = FD(44609),
-       yD = FD(44616),
-       hD = FD(1862),
-       rD = FD(1761),
-       GD = FD(1788),
-       BD = FD(44632),
- ... (319 more removed lines; see GitHub link above)
+     var pI = iI(44212),
+       rI = iI(7856),
+       mI = iI(44220);
+ 
+     function EI(II) {
+       return II.payloadKind === rI.qc.Msgpack ? (0, pI.c)(II.payload) : void 0
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L345-L557` → after: `L19-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L19-L40) · [Before (L345-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L345-L557)

```diff
-       let {
-         endsIn: FD = null,
-         ...kD
-       } = DD, {
-         endsIn: sD = null,
-         ...UD
-       } = JD;
-       return (0, ED.Ed)(kD, UD) && (0, ED.Ed)(FD, sD)
-     }
-     var ND = FD(44625);
- 
-     function aD(DD) {
-       let {
-         snapshot: JD,
-         set: FD,
-         badges: kD,
- ... (197 more removed lines; see GitHub link above)
+       if (JI.payloadKind === rI.qc.Bytes || JI.payloadKind === rI.qc.MsgpackBin) return (0, mI.b)(II, JI.payload)
+     }
+ 
+     function wI(II) {
+       return null !== II && "object" === typeof II
+     }
+   },
+   44227: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => xI,
+       c: () => kI,
+       d: () => eI,
+       g: () => uI,
+       j: () => LI
+     });
+     var pI = iI(7856),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L560-L591` → after: `L43-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L43-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L43-L86) · [Before (L560-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L560-L591)

```diff
-       return JD.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
-     }
- 
-     function AD(DD) {
-       let {
-         snapshot: JD,
-         context: FD,
-         openOnKey: UD = null,
-         tabsInMenuBar: hD
-       } = DD;
-       const {
-         t: rD
-       } = (0, pD.I)(), [GD, BD] = (0, kD.useState)(null), LD = (0, kD.useRef)(null), SD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), iD = (0, nD.r)(JD.shown.sets), mD = (0, kD.useMemo)((() => ( … [truncated]
-         const [FD, sD] = (0, kD.useState)(null), UD = JD && !1 !== FD, {
-           cabinet: xD,
-           column: dD,
- ... (16 more removed lines; see GitHub link above)
+       let iI = mI.get(II);
+       return iI || (iI = new Set, mI.set(II, iI)), iI.add(JI), () => {
+         iI.delete(JI)
+       }
+     }
+ 
+     function xI() {
+       return 0 !== wI
+     }
+ 
+     function kI(II) {
+       return EI.add(II), () => {
+         EI.delete(II)
+       }
+     }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L593-L606` → after: `L88-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L88-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L88-L211) · [Before (L593-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L593-L606)

```diff
-         }), [xD, dD, uD, UD]);
-         const zD = (0, kD.useRef)(null);
-         return (0, kD.useLayoutEffect)((() => {
-           if (null === FD) return;
-           const DD = zD.current;
-           if (zD.current = UD, !1 !== DD || !UD) return;
-           const JD = dD.current,
-             kD = uD.current,
-             sD = pD.current,
-             xD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".AchievementCabinetBadge.Picked");
-           if (JD && kD && sD && xD) {
-             const DD = xD.getBoundingClientRect(),
-               FD = sD.getBoundingClientRect().top - DD.top;
-             FD > 0 && FD < WD(JD, kD) + DD.height && (sD.scrollTop -= FD)
+       },
+       close: function(II) {
+         MI = Math.max(MI, II, wI), 0 !== wI && (wI = 0, DI(!1))
+       }
+     }
+   },
+   44212: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI,
+       f: () => uI
+     });
+     const pI = new TextDecoder;
+ 
+     function rI(II) {
+       const JI = new mI(II),
+         iI = JI.value();
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L608-L631` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L213) · [Before (L608-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L608-L631)

```diff
-         }), [dD, uD, pD, UD, FD]), UD
-       }({
-         cabinet: ZD,
-         column: ID,
-         showcase: cD,
-         shelves: LD
-       }, ED && JD.showcase.length > 0), MD = (0, kD.useMemo)((() => (0, nD.i)(JD, iD)), [JD, iD]), {
-         after: oD
-       } = (0, tD.f)(LD, "y", `${KD}|${YD}|${MD.length>0}`), {
-         saveShowcase: vD
-       } = FD, AD = (0, qD.f)(), DJ = (0, lD.c)(JD.showcase, vD && !AD ? DD => {
-         vD(DD).catch((DD => {
-           console.warn("Couldn't save the achievement showcase", DD)
-         }))
-       } : null, LD), JJ = (0, kD.useMemo)((() => mD.map((DD => ({
-         set: DD,
- ... (8 more removed lines; see GitHub link above)
+           return rI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L633-L650` → after: `L215-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L215-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L215-L236) · [Before (L633-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L633-L650)

```diff
-       })), [xJ, dJ] = (0, kD.useState)(null !== kJ), [uJ, pJ] = (0, kD.useState)((() => ({
-         withRecord: JD.hasRecord,
-         key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
-       })));
-       !uJ.withRecord && JD.hasRecord && pJ({
-         withRecord: !0,
-         key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
-       }), (0, kD.useEffect)((() => {
-         if (null === kJ) return;
-         const DD = requestAnimationFrame((() => {
-           var DD;
-           const JD = null === (DD = LD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
-           null === JD || void 0 === JD || JD.scrollIntoView({
-             block: window.matchMedia(OD).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+         return pI.decode(iI.subarray(JI, JI + II))
+       }
+       bin(II) {
+         const JI = this.take(II);
+         return this.bytes.subarray(JI, JI + II)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(II) {
+         this.enter();
+         const JI = [];
+         for (let iI = 0; iI < II; iI++) JI.push(this.value());
+         return this.depth--, JI
+       }
+       map(II) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L652-L682` → after: `L238-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L238-L257) · [Before (L652-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L652-L682)

```diff
-       }), []);
-       const zJ = null !== GD && void 0 !== GD ? GD : uJ.key,
-         jJ = null === zJ ? null : (0, yD.j)(FJ, zJ),
-         tJ = (0, kD.useCallback)(((DD, JD) => {
-           BD(DD), UJ(null), dJ(!0), null !== JD && window.matchMedia(OD).matches && requestAnimationFrame((() => {
-             var DD;
-             !0 === (null === (DD = (0, zD.g)()) || void 0 === DD ? void 0 : DD.badgePickScrollsOnlyUnderSheet) ? function(DD, JD) {
-               const FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".AchievementCabinetDetail");
-               if (!JD || !FD) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
-               const kD = JD.getBoundingClientRect().bottom - FD.offsetHeight,
-                 sD = DD.getBoundingClientRect().bottom + 8 - kD;
-               var UD;
-               sD > 0 && (null === (UD = DD.closest(".AchievementCabinetShelves")) || void 0 === UD || UD.scrollBy({
-                 top: sD,
-                 behavior: "smooth"
-               }))
- ... (15 more removed lines; see GitHub link above)
+         return this.depth--, JI
+       }
+       ext(II) {
+         const JI = this.view.getInt8(this.take(1)),
+           iI = this.take(II);
+         if (0 !== JI) {
+           if (-1 === JI) {
+             if (1 === II) return new Date(NaN);
+             if (4 === II) return new Date(1e3 * this.view.getUint32(iI, !1));
+             if (8 === II) {
+               const II = this.view.getUint32(iI, !1),
+                 JI = II >>> 2,
+                 pI = 4294967296 * (3 & II) + this.view.getUint32(iI + 4, !1);
+               return new Date(1e3 * pI + JI / 1e6)
+             }
+             if (12 === II) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L684-L827` → after: `L259-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L259-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L259-L342) · [Before (L684-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L684-L827)

```diff
-         }));
-       (0, PD.e)(JD).length > 0 && eJ.push({
-         value: wD,
-         icon: "hammer",
-         label: rD("achievements:creatorGames")
-       });
-       const yJ = (0, eD.b)({
-           pages: eJ.map((DD => DD.value)),
-           bodyRef: LD,
-           innerRef: SD,
-           tabsRef: TD,
-           mountedCount: eJ.length,
-           lastMounted: null
-         }),
-         hJ = DD => {
-           if (DD !== wD) {
- ... (128 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${JI} of ${II} bytes`)
+         }
+       }
+     }
+     const EI = new TextEncoder,
+       gI = -(2n ** 63n),
+       wI = 2n ** 63n - 1n,
+       MI = 2n ** 64n - 1n;
+ 
+     function uI(II) {
+       const JI = new xI;
+       return JI.value(II, 0), JI.bytes()
+     }
+     class xI {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+ ... (68 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L830` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L345) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L830)

```diff
-   44609: (DD, JD, FD) => {
+   44220: (II, JI, iI) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L834-L893` → after: `L349-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L349-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L349-L366) · [Before (L834-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L834-L893)

```diff
-     var kD = FD(66);
- 
-     function sD(DD) {
-       let {
-         pages: JD,
-         bodyRef: FD,
-         innerRef: sD,
-         tabsRef: UD,
-         mountedCount: xD,
-         lastMounted: dD,
-         placeFocused: uD
-       } = DD;
-       const pD = (0, kD.useRef)(new Map),
-         [zD, jD] = (0, kD.useState)(null),
-         tD = (0, kD.useRef)(zD),
-         eD = (0, kD.useRef)(0),
- ... (44 more removed lines; see GitHub link above)
+     var pI = iI(44199);
+     const rI = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class mI {
+       constructor(II) {
+         this.buf = II, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+       long() {
+         let II = this.u8(),
+           JI = 127 & II,
+           iI = 128;
+         for (; 128 & II;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L895-L921` → after: `L368-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L368-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/350.js#L368-L387) · [Before (L895-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/350.js#L895-L921)

```diff
-       }), []);
-       const qD = (0, kD.useRef)(new Map);
-       return {
-         lit: rD,
-         held: zD,
-         jumpTo: DD => {
-           BD(DD), LD(DD)
-         },
-         placeHeld: SD,
-         sectionRef: DD => {
-           let JD = qD.current.get(DD);
-           return void 0 === JD && (JD = JD => {
-             JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
-           }, qD.current.set(DD, JD)), JD
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         return JI % 2 === 1 ? -(JI + 1) / 2 : JI / 2
+       }
+       float() {
+         const II = this.take(4);
+         return this.floats().getFloat32(II, !0)
+       }
+       double() {
+         const II = this.take(8);
+         return this.floats().getFloat64(II, !0)
+       }
+       str() {
+         const II = this.size(),
+           JI = this.take(II),
+           iI = JI + II;
+         if (II <= 32) {
+           let II = "";
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   44755: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LobbyManageView: () => mD
+   44405: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI,
+       d: () => mI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L28` → after: `L9-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L9-L45) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L28)

```diff
-     var kD = FD(66),
-       sD = FD(1902),
-       UD = FD(42447),
-       xD = FD(4173),
-       dD = FD(4177),
-       uD = FD(42306),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(1447),
-       tD = FD(38795),
-       eD = FD(1788),
-       yD = FD(1875),
-       hD = FD(44760),
-       rD = FD(44768),
-       GD = FD(44781),
-       BD = FD(44790),
- ... (5 more removed lines; see GitHub link above)
+     let pI = Number.NEGATIVE_INFINITY;
+ 
+     function rI() {
+       pI = performance.now()
+     }
+ 
+     function mI(II, JI) {
+       return JI - pI <= II
+     }
+   },
+   44385: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI
+     });
+     const pI = {
+       stop: () => pI,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L31-L109` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L48-L53) · [Before (L31-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L31-L109)

```diff
-       let {
-         sectionRef: JD,
-         held: FD,
-         heading: kD,
-         children: sD
-       } = DD;
-       return (0, qD.jsxs)("section", {
-         ref: JD,
-         className: "ScrollSection",
-         "data-pad-initial-area": FD || void 0,
-         children: [kD && (0, qD.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": FD || void 0,
-           "data-pad-unavailable": FD || void 0,
-           children: (0, qD.jsx)(nD.e, {
-             label: kD
- ... (63 more removed lines; see GitHub link above)
+       EI = !0;
+       try {
+         II()
+       } finally {
+         EI = !1
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L112-L200` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L56-L70) · [Before (L112-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L112-L200)

```diff
-     function TD(DD) {
-       var JD;
-       const {
-         t: FD
-       } = (0, jD.I)(), {
-         pages: UD,
-         landing: xD
-       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), [eD] = (0, kD.useState)(null !== (JD = null === xD || void 0 === xD ? void 0 : xD.page) && void 0 !== JD ? JD : null), yD = null !== eD && UD.includes(eD) ? [eD, ...UD.filter((DD => DD  … [truncated]
-         const JD = (0, LD.b)((0, LD.d)(DD.manage.state.rules, (DD => DD.value)));
-         return Math.max(1, Math.ceil(JD.length / ZD))
-       })), GD = yD.flatMap((DD => "rules" === DD ? Array(rD).fill(DD) : [DD])), BD = (0, hD.e)(1, GD.length), nD = GD.slice(0, BD), TD = new Set(nD), iD = BD < GD.length, mD = iD ? nD.filter((DD => "rules" === DD)).length * ZD : 1 / 0, KD = (0, kD.useRef)(DD.focusRequest);
-       KD.current = DD.focusRequest;
-       const ED = (0, cD.b)({
-           pages: UD,
-           bodyRef: dD,
-           innerRef: uD,
- ... (73 more removed lines; see GitHub link above)
+     function MI(II, JI) {
+       if (EI) return !1;
+       switch (II) {
+         case pI.L.MouseDown:
+         case pI.L.MouseUp:
+         case pI.L.TouchStart:
+         case pI.L.TouchEnd:
+         case pI.L.TouchCancel:
+         case pI.L.TouchButton:
+           return !0;
+         case pI.L.KeyDown:
+         case pI.L.KeyUp:
+           return 0 === (JI & rI.e.Repeat) && !(0, mI.e)(document.activeElement);
+         default:
+           return !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L205-L230` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L75-L77) · [Before (L205-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L205-L230)

```diff
-       let {
-         leaderboard: JD
-       } = DD;
-       const FD = (0, uD.e)(),
-         pD = (0, dD.f)((0, UD.c)()),
-         zD = (0, xD.l)(),
-         [jD, tD] = (0, kD.useState)((() => iD(zD))),
-         [eD, yD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         null === zD && (0, sD.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kD.useEffect)((() => {
-         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : iD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
-           name: zD.focusName,
- ... (10 more removed lines; see GitHub link above)
+       gI || (gI = !0, queueMicrotask((() => {
+         gI = !1, II()
+       })))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L233` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L80) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L233)

```diff
-   44609: (DD, JD, FD) => {
+   44494: (II, JI, iI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L235` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L82) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L235)

```diff
-       b: () => sD
+       e: () => pI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L237` → after: `L84-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L84-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L84-L92) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L237)

```diff
-     var kD = FD(66);
+     const pI = 2e3
+   },
+   44501: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       c: () => mI,
+       g: () => rI
+     });
+     let pI = null;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L240-L327` → after: `L95-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L95-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/351.js#L95-L123) · [Before (L240-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/351.js#L240-L327)

```diff
-       let {
-         pages: JD,
-         bodyRef: FD,
-         innerRef: sD,
-         tabsRef: UD,
-         mountedCount: xD,
-         lastMounted: dD,
-         placeFocused: uD
-       } = DD;
-       const pD = (0, kD.useRef)(new Map),
-         [zD, jD] = (0, kD.useState)(null),
-         tD = (0, kD.useRef)(zD),
-         eD = (0, kD.useRef)(0),
-         [yD, hD] = (0, kD.useState)(JD[0]),
-         rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
-         GD = (0, kD.useRef)(uD);
- ... (72 more removed lines; see GitHub link above)
+       pI = II
+     }
+ 
+     function mI(II) {
+       pI === II && (pI = null)
+     }
+ 
+     function EI() {
+       var II;
+       null === (II = pI) || void 0 === II || II()
+     }
+   },
+   44388: (II, JI, iI) => {
+     function pI(II, JI) {
+       if (!Object.prototype.hasOwnProperty.call(II, JI)) throw new TypeError("attempted to use private field on non-instance");
+       return II
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44632: (DD, JD, FD) => {
+   44530: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L6)

```diff
-       d: () => jD,
+       b: () => kI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L8)

```diff
-       f: () => pD
+       i: () => uI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L28` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L17) · [Before (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L28)

```diff
-     var kD = FD(66),
-       sD = FD(1447),
-       UD = FD(1862),
-       xD = FD(44616),
-       dD = FD(41669),
-       uD = FD(1349);
- 
-     function pD(DD) {
-       const [JD, FD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)(null);
-       return {
-         claiming: JD === DD,
-         failed: sD === DD,
-         send: JD => {
-           FD(DD), UD(null), JD().catch((JD => {
-             console.warn("Couldn't claim achievements", JD), UD(DD)
-           })).finally((() => {
- ... (3 more removed lines; see GitHub link above)
+     var pI = iI(2687),
+       rI = iI(1683),
+       mI = iI(44199),
+       EI = iI(44207),
+       gI = iI(44227);
+     const wI = new class {
+       constructor() {
+         this.members = new Map
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L30-L315` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L19-L36) · [Before (L30-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L30-L315)

```diff
-     }
- 
-     function zD(DD) {
-       let {
-         badge: JD,
-         claims: FD,
-         className: kD,
-         failedClassName: zD
-       } = DD;
-       const {
-         t: jD,
-         selectedLanguage: tD
-       } = (0, sD.I)(), eD = pD(JD.key), yD = (0, xD.l)(JD);
-       return yD ? yD.here ? (0, uD.jsxs)(uD.Fragment, {
-         children: [(0, uD.jsx)(UD.q, {
-           className: kD,
- ... (270 more removed lines; see GitHub link above)
+       apply(II) {
+         const JI = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const pI of II.xJ) {
+           let II = this.members.get(pI.kJ);
+           if (II || (II = {
+               name: null,
+               settings: {}
+             }, this.members.set(pI.kJ, II), JI.added.push(pI.kJ)), null !== pI.eJ && (II.name = pI.eJ), null !== pI.PJ || pI.DJ.length > 0) {
+             const iI = null === pI.PJ ? {} : JSON.parse(pI.PJ);
+             Object.assign(II.settings, iI);
+             for (const JI of pI.DJ) delete II.settings[JI], iI[JI] = void 0;
+             JI.settingChanges.push({
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L317-L348` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L38-L45) · [Before (L317-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L317-L348)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function LD(DD, JD, FD, kD) {
-       return kD ? FD ? DD("achievements:otherFriendsHaveOne") : DD("achievements:otherFriendsHaveMany", {
-         count: JD
-       }) : FD ? DD("achievements:friendsHaveOne") : DD("achievements:friendsHaveMany", {
-         count: JD
-       })
-     }
- 
-     function SD(DD) {
-       let {
-         friend: JD
- ... (16 more removed lines; see GitHub link above)
+           }
+         }
+         for (const pI of II.LJ) {
+           const II = this.members.get(pI);
+           var iI;
+           if (II) this.members.delete(pI), JI.removed.push({
+             playerId: pI,
+             name: null !== (iI = II.name) && void 0 !== iI ? iI : void 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L367-L460` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L50-L51) · [Before (L367-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L367-L460)

```diff
-     }
-   },
-   44692: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(41696),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(41669),
-       pD = FD(1349);
- 
-     function zD(DD) {
-       let {
- ... (78 more removed lines; see GitHub link above)
+       has(II) {
+         return this.members.has(II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L462-L504` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L53-L54) · [Before (L462-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L462-L504)

```diff
-       return FD
-     }
-   },
-   44652: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => jD,
-       f: () => zD
-     });
-     var kD = FD(66),
-       sD = FD(1927),
-       UD = FD(1393),
-       xD = FD(41681);
-     let dD = 0;
-     const uD = new Set;
- 
-     function pD(DD) {
- ... (27 more removed lines; see GitHub link above)
+       ids() {
+         return [...this.members.keys()]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L506-L517` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L56-L60) · [Before (L506-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L506-L517)

```diff
-     }
-   },
-   44685: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD,
-       e: () => UD
-     });
-     var kD = FD(4316);
- 
-     function sD(DD, JD) {
-       let FD = 0;
-       for (const UD in DD.unlocks) {
+       getName(II) {
+         var JI, iI;
+         return null !== (JI = null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : void 0
+       }
+       getSettings(II) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L519` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L62) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L519)

```diff
-         (null === (sD = (0, kD.j)(UD)) || void 0 === sD ? void 0 : sD.scope) === JD && FD++
+         return null === (JI = this.members.get(II)) || void 0 === JI ? void 0 : JI.settings
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L521-L556` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L64-L66) · [Before (L521-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L521-L556)

```diff
-       return FD
-     }
- 
-     function UD(DD) {
-       const {
-         creatorSet: JD
-       } = DD, FD = [];
-       if (JD) {
-         const {
-           scope: UD,
-           name: xD
-         } = JD.game, dD = JD.achievements.map((JD => {
-           const FD = (0, kD.f)(UD, JD.id),
-             sD = Object.hasOwn(DD.unlocks, FD) ? DD.unlocks[FD] : null,
-             xD = Object.hasOwn(DD.counters, FD) ? DD.counters[FD] : 0;
-           return {
- ... (20 more removed lines; see GitHub link above)
+       getSetting(II, JI) {
+         var iI;
+         return null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.settings[JI]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L558-L588` → after: `L68-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L68-L72) · [Before (L558-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L558-L588)

```diff
-       for (const kD of DD.creatorGames) kD.scope !== (null === JD || void 0 === JD ? void 0 : JD.game.scope) && FD.push({
-         scope: kD.scope,
-         name: kD.name,
-         current: !1,
-         unlocked: sD(DD, kD.scope),
-         total: null,
-         achievements: []
-       });
-       return FD
-     }
- 
-     function xD(DD, JD) {
-       const FD = (0, kD.j)(JD);
-       if (!FD || !(0, kD.g)(FD.scope)) return null;
-       const [sD] = UD(DD), xD = null !== sD && void 0 !== sD && sD.current && sD.scope === FD.scope ? sD.achievements.find((DD => DD.key === JD)) : void 0;
-       return xD ? {
- ... (15 more removed lines; see GitHub link above)
+       clear() {
+         this.members.clear()
+       }
+     };
+     let MI = {};
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L590-L618` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L74-L75) · [Before (L590-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L590-L618)

```diff
-     function uD() {
-       const {
-         userContext: DD,
-         isUserContextUpdating: JD
-       } = (0, UD.b)(), [FD, uD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         if (JD) return;
-         let FD = !0;
-         return uD(null),
-           function(DD, JD) {
-             var FD;
-             if ((null === (FD = dD) || void 0 === FD ? void 0 : FD.userContext) === DD && JD - dD.requestedAtMs < xD) return dD.response;
-             const kD = sD.b.makeSocialApiRequest("/social/get-friends-achievements", DD, {}),
-               UD = {
-                 userContext: DD,
-                 response: kD,
- ... (13 more removed lines; see GitHub link above)
+     function uI(II) {
+       return MI[II]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L620` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L77) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L620)

```diff
-     let pD = null;
+     const xI = new rI.b;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L622-L627` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L79-L80) · [Before (L622-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L622-L627)

```diff
-     function zD(DD, JD) {
-       if (pD) return pD(JD);
-       const FD = {
-         achKey: JD
-       };
-       return sD.b.makeSocialApiRequest("/social/get-achievement-friends", DD, FD).then((DD => DD.achFriends))
+     function kI(II) {
+       return xI.add(II)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L650-L696` → after: `L83-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L83-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L83-L109) · [Before (L650-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L650-L696)

```diff
-     function jD(DD, JD) {
-       const [FD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(DD);
-       (0, kD.useEffect)((() => {
-         dD.current = DD
-       }), [DD]);
-       const pD = (0, kD.useMemo)((() => {
-         var JD;
-         if (null === DD || void 0 === DD || !DD.achView || !DD.achAll) return null;
-         const kD = (null === FD || void 0 === FD ? void 0 : FD.over) === DD ? FD : null,
-           xD = null === (JD = DD.achOwnClaimable) || void 0 === JD ? void 0 : JD.filter((DD => !(null !== kD && void 0 !== kD && kD.claimed.includes(DD))));
-         let dD;
-         if (xD && DD.achOwnAll) dD = function(DD, JD, FD) {
-           var kD;
-           const sD = {
-             ...JD.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function eI(II) {
+       xI.callEach(II, "a roster listener")
+     }(0, gI.g)(mI.cb, (II => {
+       const JI = (0, EI.f)(mI.cb, II);
+       if (void 0 === JI) return;
+       const iI = JI.xJ.some((II => {
+           let {
+             kJ: JI,
+             eJ: iI
+           } = II;
+           return null !== iI && wI.has(JI) && wI.getName(JI) !== iI
+         })),
+         {
+           added: rI,
+           removed: gI,
+           settingChanges: MI
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L698-L722` → after: `L111-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L111-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L111-L123) · [Before (L698-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L698-L722)

```diff
-         return null !== kD && void 0 !== kD && kD.showcase ? {
-           ...dD,
-           showcase: kD.showcase
-         } : dD
-       }), [DD, FD]);
-       if (!JD) return {
-         snapshot: pD,
-         saveShowcase: null,
-         claims: null
-       };
-       const zD = DD => {
-           const JD = dD.current;
-           JD && xD((FD => DD((null === FD || void 0 === FD ? void 0 : FD.over) === JD ? FD : {
-             over: JD,
-             showcase: null,
-             claimed: []
- ... (9 more removed lines; see GitHub link above)
+         pI.b.replaceAll(II)
+       }(), eI({
+         kind: "roster",
+         members: xI,
+         settings: uI
+       })
+     })), (0, gI.g)(mI.Q, (II => {
+       const JI = (0, EI.f)(mI.Q, II);
+       if (void 0 !== JI) {
+         for (const {
+             mI: II,
+             EI: iI,
+             gI: pI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L725-L740` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L129-L132) · [Before (L725-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L725-L740)

```diff
-       return {
-         snapshot: pD,
-         saveShowcase: async DD => {
-           const FD = await JD.saveShowcase(DD);
-           zD((DD => ({
-             ...DD,
-             showcase: FD
-           })))
-         },
-         claims: {
-           claim: jD,
-           claimAll: () => {
-             var DD;
-             return jD(null !== (DD = null === pD || void 0 === pD ? void 0 : pD.claimable) && void 0 !== DD ? DD : [])
-           }
-         }
+         eI({
+           kind: "cosmetics",
+           updates: JI
+         })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L742` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L134-L144) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L742)

```diff
-     }
+     })), (0, gI.c)((() => {
+       wI.clear(), MI = {}, pI.b.clear(), eI({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, gI.d)((() => {
+       wI.clear(), eI({
+         kind: "reset",
+         resume: !0
+       })
+     }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L744-L746` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L146-L148) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L744-L746)

```diff
-   44688: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => ZD
+   57172: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       packetTapSource: () => kI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L748-L750` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L150-L156) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L748-L750)

```diff
-     var kD = FD(66),
-       sD = FD(41676),
-       UD = FD(44616);
+     var pI = iI(2706),
+       rI = iI(44180),
+       mI = iI(7844),
+       EI = iI(44530),
+       gI = iI(41948),
+       wI = iI(12),
+       MI = (iI(1829), iI(42437), iI(7856));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L752-L771` → after: `L158-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L158-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L158-L177) · [Before (L752-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L752-L771)

```diff
-     function xD(DD, JD, FD) {
-       const kD = [...DD];
-       return FD < kD.length ? [kD[JD], kD[FD]] = [kD[FD], kD[JD]] : kD.push(...kD.splice(JD, 1)), kD
-     }
- 
-     function dD(DD, JD, FD) {
-       let kD;
-       if ("shelf" === JD.from) {
-         if (null === JD.badge.face.unlockedAt || "off" === FD) return null;
-         kD = function(DD, JD, FD) {
-           const kD = DD.findIndex((DD => (0, UD.c)(JD, DD))),
-             sD = [...DD];
-           return -1 !== kD ? (sD[kD] = JD.face.key, xD(sD, kD, FD)) : (FD < sD.length ? sD[FD] = JD.face.key : sD.push(JD.face.key), sD)
-         }(DD, JD.badge, FD)
-       } else {
-         if (JD.index < 0 || JD.index >= DD.length) return null;
- ... (4 more removed lines; see GitHub link above)
+     function uI(II) {
+       const JI = II.host(),
+         iI = [],
+         pI = [NaN, NaN, NaN];
+       let mI = Number.MAX_SAFE_INTEGER,
+         EI = !1;
+       if (null !== JI && void 0 !== JI && JI.isCoreRunning)
+         if (JI.api.readPosition(JI.api.localId, pI)) {
+           EI = JI.chunks.isLoaded(pI[0], pI[1], pI[2]);
+           const II = JI.api.apiView;
+           mI = Math.max(Math.abs(rI.v.localVel(II, 0, 0)), Math.abs(rI.v.localVel(II, 0, 1)), Math.abs(rI.v.localVel(II, 0, 2))), EI || iI.push("the player's chunk isn't stored")
+         } else iI.push("the local player hasn't spawned");
+       else iI.push("no game session");
+       const gI = II.header();
+       let uI = !0;
+       if (II.rendererBound()) {
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L773-L789` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L179) · [Before (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L773-L789)

```diff
-       return kD.length === DD.length && kD.every(((JD, FD) => JD === DD[FD])) || kD.length > sD.h ? null : kD
-     }
-     const uD = 400,
-       pD = 8,
-       zD = 24,
-       jD = 48,
-       tD = .84,
-       eD = 50,
-       yD = "data-achievement-drop",
-       hD = {
-         phase: "idle"
-       },
-       rD = {
-         type: "none"
-       };
- 
- ... (1 more removed lines; see GitHub link above)
+       const eI = EI ? 0 : 1;
```
